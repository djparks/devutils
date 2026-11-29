# Spring Boot Naming variations, i.e. Relaxed Binding

Yes. One of the more confusing parts of Spring Boot troubleshooting is that the same property may appear in 4 or 5 different naming conventions depending on where it's defined.

Example Property

Suppose you have this in Java:

@ConfigurationProperties(prefix = "my.service")
public class MyServiceProperties {

    private String baseUrl;
    private int timeoutSeconds;

}


Spring Boot thinks of these properties as:

my.service.base-url
my.service.timeout-seconds


But they might appear differently in various places.

1. Spring Boot .properties

Usually kebab-case (recommended):

my.service.base-url=https://api.example.com
my.service.timeout-seconds=30


Sometimes you'll see camelCase:

my.service.baseUrl=https://api.example.com
my.service.timeoutSeconds=30


Spring Boot generally accepts both.

2. Spring Boot YAML
my:
  service:
    base-url: https://api.example.com
    timeout-seconds: 30


or

my:
  service:
    baseUrl: https://api.example.com

3. Java @Value

The code often references the property in kebab-case:

@Value("${my.service.base-url}")
private String baseUrl;


or

@Value("${my.service.baseUrl}")
private String baseUrl;


Both may work because Spring uses "relaxed binding".

4. Environment Variables (Linux, Docker, Rancher, Kubernetes)

Periods become underscores.

Dashes become underscores.

Everything becomes uppercase.

MY_SERVICE_BASE_URL
MY_SERVICE_TIMEOUT_SECONDS


Example:

export MY_SERVICE_BASE_URL=https://api.example.com


Docker:

environment:
  MY_SERVICE_BASE_URL: https://api.example.com


Kubernetes:

env:
  - name: MY_SERVICE_BASE_URL
    value: https://api.example.com


Rancher UI often shows:

MY_SERVICE_BASE_URL

5. System Properties (-D)

JVM startup arguments usually keep dots:

java \
  -Dmy.service.base-url=https://api.example.com \
  -jar app.jar


or

-Dmy.service.baseUrl=https://api.example.com

Common Translation Rules
Spring Property	Environment Variableserver.port	SERVER_PORT
spring.datasource.url	SPRING_DATASOURCE_URL
spring.datasource.username	SPRING_DATASOURCE_USERNAME
my.service.base-url	MY_SERVICE_BASE_URL
logging.level.root	LOGGING_LEVEL_ROOT

General rule:

lower.case.with.dots-and-dashes
↓
UPPER_CASE_WITH_UNDERSCORES

Lists and Arrays

Property:

app.servers[0]=server1
app.servers[1]=server2


Environment variables:

APP_SERVERS_0=server1
APP_SERVERS_1=server2


Kubernetes/Rancher:

env:
- name: APP_SERVERS_0
  value: server1

Nested Objects

Java:

@ConfigurationProperties("database")
public class DatabaseProperties {

    private Pool pool;

}


Property:

database.pool.max-size=20


Environment variable:

DATABASE_POOL_MAX_SIZE=20

When Hunting Down a Value

If code references:

@Value("${customer.api.url}")


search for all of these:

customer.api.url
customer-api-url
customerApiUrl
CUSTOMER_API_URL


And if it comes from a @ConfigurationProperties(prefix="customer.api") class, also search for:

api.url
api-url
url


because the prefix may be defined separately.

Property Source Precedence

A value in Rancher/Kubernetes may override what's in the .properties file.

Typical Spring Boot order (highest first):

Command-line args
--server.port=9090

JVM properties
-Dserver.port=9090

Environment variables
SERVER_PORT=9090

application.properties
application.yml

So if you see:

my.service.base-url=https://dev.example.com


but the application is using:

https://prod.example.com


there is a good chance Rancher, Docker, Kubernetes, or a startup argument is overriding it.

A trick I use when debugging is to search for all variants simultaneously:

my.service.base-url
my.service.baseUrl
MY_SERVICE_BASE_URL
base-url
baseUrl


That usually reveals whether the value comes from code, application.properties, a Helm chart, Kubernetes manifest, Rancher environment variable, ConfigMap, Secret, or JVM startup parameter.