# Splunk Help

A Splunk query (written in SPL, the Search Processing Language) is a pipeline. Each command is separated by a pipe (`|`), and the output of one command feeds into the next [help.splunk](https://help.splunk.com/ja-jp/splunk-cloud-platform/search/search-manual/10.8/using-the-search-app/anatomy-of-a-search).

```spl
index=web sourcetype=access_combined status>=500 earliest=-24h
| eval is_slow=if(response_time>2, 1, 0)
| stats count, avg(response_time) AS avg_rt BY host
| where count > 10
| sort -count
| head 5
```

## Search terms (the base search)

The first part, before any pipe, runs an implied `search` command that pulls events from the index. It can include: [splunk](https://www.splunk.com/en_us/blog/learn/splunk-cheat-sheet-query-spl-regex-commands.html)

- **Data selectors:** `index=`, `sourcetype=`, `source=`, `host=`
- **Keywords and phrases:** `error`, `"database error"`
- **Field/value pairs and comparisons:** `status=404`, `code!=200`, `bytes>1000`
- **Boolean operators:** `AND` is implied between terms. `OR` and `NOT` must be uppercase. Use parentheses to group, because `OR` is evaluated before `AND`. [tryhackme](https://tryhackme.com/room/splunkexploringspl)
- **Wildcards:** `fail*`
- **Time modifiers:** `earliest=-24h latest=now`

The more you filter here, the faster the query runs.

## Pipe and commands

After each pipe, the first word is the command name. The rest of the text is handled in a way specific to that command. Common commands fall into a few groups: [help.splunk](https://help.splunk.com/ja-jp/splunk-cloud-platform/search/search-manual/10.8/using-the-search-app/anatomy-of-a-search)

- **Filtering:** `search`, `where`, `dedup`, `head`/`tail`
- **Creating or changing fields:** `eval`, `rex`, `rename`, `lookup`
- **Transforming and stats:** `stats`, `chart`, `timechart`, `top`/`rare`, `transaction`
- **Formatting output:** `table`, `fields`, `sort`

([Exploring Splunk](https://www.splunk.com/en_us/pdfs/exploring-splunk.pdf)) [splunk](https://www.splunk.com/en_us/pdfs/exploring-splunk.pdf)

## Arguments, functions, clauses

- **Arguments** control how a command behaves, like `head 5` or `fields - percent`.
- **Functions** calculate values, like `count`, `avg()`, `sum()` and `dc()` in `stats`, or `if()`, `round()` and `strftime()` in `eval`.
- **Clauses** group or rename results, like `BY host` or `AS avg_rt`. [help.splunk](https://help.splunk.com/en/splunk-cloud-platform/search/search-manual/10.5.2605/search-overview/about-the-search-language)

## Subsearches

A search in square brackets, like `[search ...]`, runs first. Its results are then fed into the outer search, which is commonly done with `join`, `append`, or as a filter. [tryhackme](https://tryhackme.com/room/splunkexploringspl)

## Rough SQL comparison

| SQL | SPL |
| --- | --- |
| FROM / WHERE | base search (`index=... field=value`) |
| SELECT | `fields` / `table` |
| GROUP BY | `stats ... BY` |
| HAVING | ` | where` after `stats` |
| ORDER BY | `sort` (`-field` for descending) |
| DISTINCT | `dedup` |
| LIMIT | `head` |

([Splunk SPL for SQL users](https://help.splunk.com/en/splunk-enterprise/search/spl-search-reference/10.6/quick-reference/splunk-spl-for-sql-users)) [help.splunk](https://help.splunk.com/en/splunk-enterprise/search/spl-search-reference/10.6/quick-reference/splunk-spl-for-sql-users)

In short: filter as much as you can up front, then transform, then format.
