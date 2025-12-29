# Clean Employee API

## Overview

This section covers basic information on the Clean Employee API endpoints.\
To learn more about the API and its endpoints, follow the links below:

<table data-card-size="large" data-view="cards"><thead><tr><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td>Clean Employee API endpoints</td><td><a href="#clean-employee-endpoints">#clean-employee-endpoints</a></td></tr><tr><td>Request types</td><td><a href="#request-types">#request-types</a></td></tr><tr><td>Rate limits</td><td><a href="#rate-limits">#rate-limits</a></td></tr><tr><td>Credits</td><td><a href="#credits">#credits</a></td></tr></tbody></table>

## Clean Employee endpoints

Clean Employee API features **two search** and **two collect** endpoints.\
Use the endpoints with any API-compatible application to retrieve Clean Employee data.

| Request type | Endpoint                                                     | Function                                                             |
| ------------ | ------------------------------------------------------------ | -------------------------------------------------------------------- |
| POST         | */v2/employee\_clean/search/es\_dsl*                         | Search for relevant employee profiles using Elasticsearch DSL schema |
| POST         | */v2/employee\_clean/search/es\_dsl/preview*                 | Retrieves a small set of partial data using Elasticsearch queries    |
| GET          | */v2/employee\_clean/collect/{employee\_id}*                 | Collect employee data using IDs                                      |
| GET          | */v2/employee\_clean/collect/{profile\_url/shorthand\_name}* | Collect Clean Employee data using profile URLs or shorthand names\*  |

\*📌 Full profile URL example: [www.professional-network.com/john-doe.\\](http://www.professional-network.com/john-doe.\\)
Shorthand name example: john-doe.

### Bulk Collect

Use the following endpoints to retrieve Clean Employee API data in bulk:

| Request type | Endpoint and function                                       |
| ------------ | ----------------------------------------------------------- |
| POST         | */v2/data\_requests/employee\_clean/id\_file*               |
| POST         | */v2/data\_requests/employee\_clean/es\_dsl*                |
| POST         | */v2/data\_requests/employee\_clean/shorthand\_names*       |
| POST         | */v2/data\_requests/employee\_clean/urls*                   |
| GET          | */v2/data\_requests/{data\_request\_id}/files*              |
| GET          | */v2/data\_requests/{data\_request\_id}/files/{file\_name}* |

### Webhook subscriptions

Webhook subscription feature allows you to set up subscriptions and be notified of work experience changes in selected employee profiles.

Use the following endpoints to subscribe to changes in employee data:

| Request type | Endpoint                                                        |
| ------------ | --------------------------------------------------------------- |
| POST         | */v2/subscriptions/experience\_changes/employee\_clean/es\_dsl* |
| POST         | */v2/subscriptions/experience\_changes/employee\_clean/ids*     |
| POST         | */v2/subscriptions/experience\_changes/employee\_clean/all*     |

Learn more about <a href="clean-employee-api/endpoints/webhook-subscriptions" class="button secondary">Webhook subscriptions</a>

## Request types

{% hint style="warning" %}
All Clean Employee API requests must be made over HTTPS. Requests made over HTTP will fail or be redirected to HTTPS.
{% endhint %}

Clean data API supports two types of requests:

* **Search** endpoints support POST requests only.
* **Collect** endpoints support the GET requests only.

| Request type | Endpoint and function                                        |
| ------------ | ------------------------------------------------------------ |
| POST         | */v2/employee\_clean/search/es\_dsl*                         |
| POST         | */v2/employee\_clean/search/es\_dsl/preview*                 |
| GET          | */v2/employee\_clean/collect/{employee\_id}*                 |
| GET          | */v2/employee\_clean/collect/{profile\_url/shorthand\_name}* |

## Rate limits

Clean Employee API endpoints restrict the requests allowed per second.

{% columns %}
{% column %}
Search endpoints

Collection endpoints

Bulk Collect search and collection endpoints
{% endcolumn %}

{% column %}
18 requests per second

54 requests per second

27 requests per second
{% endcolumn %}
{% endcolumns %}

## Credits

**One** search **credit** is deducted for **one** **successful** (200) **request** in the search endpoints:

* */v2/employee\_clean/search/es\_dsl*
* */v2/employee\_clean/search/es\_dsl/preview*

**One** collect **credit** is deducted for **one** **successful** (200) **request** in the collection endpoints:

* */v2/employee\_clean/collect/{employee\_id}*
* */v2/employee\_clean/collect/{profile\_url/shorthand\_name}*

{% hint style="warning" %}
Remember that making one Bulk Collect request will consume more credits as you get bigger data batches.
{% endhint %}

***

Read more about the credits in the following topic:

<table data-view="cards"><thead><tr><th></th><th data-hidden data-card-target data-type="content-ref"></th></tr></thead><tbody><tr><td>General information about credits</td><td><a href="../api-introduction/credits">credits</a></td></tr></tbody></table>


# Data Dictionary: Clean Employee API

Data dictionary for data retrieved using Clean Employee API endpoints.\
This data dictionary shows all available data points, explains their values, and provides data samples from the Clean Employee API data.

{% tabs %}
{% tab title="Data points per category" %}

1. [Metadata](#metadata)
2. [Identifiers](#identifiers)
3. [Skills](#skills)
4. [Experience](#experience)
5. [Education](#education)
6. [Hidden collections](#hidden-collections)
7. [Location](#location)
8. [Recommendations and connections](#recommendations-and-connections)
9. [Languages](#languages)
10. [Certifications](#certifications)
11. [Courses](#courses)
12. [Awards](#awards)
13. [Activity](#activity)
14. [Organizations](#organizations)
15. [Patents](#patents)
16. [Publication](#publications)
    {% endtab %}
    {% endtabs %}

{% hint style="info" %}
The data provided in the samples is strictly intended for illustrative purposes, allowing you to visualize its appearance and format.
{% endhint %}

## Metadata

| Data point     | Processing | Description                                                                                                                        | Data type |
| -------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `last_updated` | Cleaned    | Date the record was last updated                                                                                                   | String    |
| `is_deleted`   | Raw        | <p>Indicates whether the profile was accessible:<br><code>1</code> – deleted or private<br><code>0</code> – publicly available</p> | Integer   |

{% code title="Meta data" %}

```json
"last_updated": "2023-07-29",
"is_deleted": 0
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point     | Cleaning action                                |
| -------------- | ---------------------------------------------- |
| `last_updated` | Value is converted to the *yyyy-mm-dd* format. |

</details>

***

## Identifiers

| Data point                      | Processing | Description                                        | Data type        |
| ------------------------------- | ---------- | -------------------------------------------------- | ---------------- |
| `id`                            | Raw        | Employee record identification key in our database | Integer          |
| `full_name`                     | Cleaned    | Full name                                          | String           |
| `name_first`                    | Raw        | First name                                         | String           |
| `name_middle`                   | Enriched   | Middle name                                        | String           |
| `name_last`                     | Enriched   | Last name                                          | String           |
| `websites_professional_network` | Raw        | Professional network profile URL                   | String           |
| `shorthand_names`               | Raw        | Historical shorthand name list                     | Array of strings |
| `picture_url`                   | Raw        | Profile picture URL                                | String           |
| `follower_count`                | Raw        | Profile follower count                             | Integer          |
| `public_profile_id`             | Raw        | Publicly provided employee URN                     | String           |

{% code title="Identifiers" %}

```json
{
  "id": 4290,
  "full_name": "John Leonardo Doe",
  "name_first": "John",
  "name_middle": "Leonardo",
  "name_last": "Doe",
  "websites_professional_network": "https://www.professional_network.com/in/john-leonardo-doe",
  "shorthand_names": [
    "john-leonardo-doe"
  ],
  "picture_url": "https://static.lnk.com/sc/h/9c8pery4andzj6ohjkjp54ma2",
  "follower_count": 445,
  "public_profile_id": "123456789"
}
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point    | Cleaning action                                                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `full_name`   | <ul><li>Special characters/emojis are removed;</li><li>Any words that follow a comma or in parentheses are removed;</li><li>Titles (preceding or following the name) are removed.</li></ul> |
| `name_middle` | Parsed from `member_full_name`*.*                                                                                                                                                           |
| `name_last`   | Parsed from `member_full_name`*.*                                                                                                                                                           |

</details>

***

## Skills

| Data point | Processing | Description | Data type        |
| ---------- | ---------- | ----------- | ---------------- |
| `skills`   | Enriched   | Skill list  | Array of strings |

{% code title="Skills" %}

```json
"skills": [
        "3d",
        "3d printing",
        "creative",
        "design",
        "electronics",
        "photography",
        "programming"
    ]
```

{% endcode %}

<details>

<summary>Enriching action</summary>

| Data point | Enriching action                                              |
| ---------- | ------------------------------------------------------------- |
| `skills`   | Enriched with our ML model from different description fields. |

</details>

***

## Experience

| Data point                         | Processing | Description                                                                                                                                                                                                                                                                                                                                                                                                              | Data type |
| ---------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `description`                      | Raw        | Job position description                                                                                                                                                                                                                                                                                                                                                                                                 | String    |
| `company_id`                       | Enriched   | Employer's identification key                                                                                                                                                                                                                                                                                                                                                                                            | Integer   |
| `headline`                         | Raw        | Title found in the profile headline                                                                                                                                                                                                                                                                                                                                                                                      | String    |
| `generated_headline`               | Raw        | <p>A user-written headline that can be found in web search, <code>also viewed</code> and other publicly available spaces.<br>It serves the same purpose as the <code>title</code> but is derived from a different source, potentially providing more accurate and up-to-date profile information.<br>This field <strong>should be used in place</strong> <code>title</code> as it reflects the latest user activity.</p> | String    |
| `job_title`                        | Cleaned    | Current job position title                                                                                                                                                                                                                                                                                                                                                                                               | String    |
| `is_decision_maker`                | Enriched   | <p>Indicates whether the employee is a decision-maker based on <code>job\_title</code><br><code>1</code> – Employee is marked a decision-maker in the current role<br><code>0</code> – Employee is not marked a decision-maker in the current role</p>                                                                                                                                                                   | Integer   |
| `job_description`                  | Raw        | Current job position description                                                                                                                                                                                                                                                                                                                                                                                         | String    |
| `total_experience_duration`        | Enriched   | <p>Summed up experience.<br>Converted to Professional network-like text, e.g.,<code>2 Years 11 Months</code></p>                                                                                                                                                                                                                                                                                                         | String    |
| `total_experience_duration_months` | Enriched   | Summed up experience (displayed as months)                                                                                                                                                                                                                                                                                                                                                                               | Integer   |

{% code title="Experience" %}

```json
"company_id": 10101010,
"description": "Examples Engineer, with a Master's Degree in Examples.",
"headline": "Examples Engineer @ Example Company",
"generated_headline": "Examples Engineer @ Example Company",
"job_title": "Examples Engineer",
"job_description": "Advice on the Examples generation.\\\\nWe develop Examples Modeling and Custom Examples",
"total_experience_duration": "2 Years 11 Months"
"total_experience_duration_months": 35, 
```

{% endcode %}

<details>

<summary>Cleaning and enriching actions</summary>

| Data point                         | Cleaning/enriching action                                               |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `company_id`                       | Company ID from an active experience record from `member_experience`*.* |
| `job_title`                        | Special characters are removed.                                         |
| `date_from`                        | -Value is converted to the `yyyy-mm-dd` format.                         |
| `total_experience_duration`        | Values converted to readable text.                                      |
| `total_experience_duration_months` | Field aggregated from `duration` values.                                |

</details>

***

{% hint style="warning" %}
The `experience` table is mapped with our historical data due to source's policy of hiding the work experience on certain employees' profiles.
{% endhint %}

| Data point         | Processing | Description                                      | Data type        |
| ------------------ | ---------- | ------------------------------------------------ | ---------------- |
| `experience`       | -          | Work experience details                          | Array of objects |
| `company_id`       | Raw        | Workplace (company) identifier in our database   | Integer          |
| `date_from`        | Cleaned    | Employment start date                            | String (date)    |
| `date_from_year`   | Cleaned    | Employment start year                            | Integer          |
| `date_from_month`  | Cleaned    | Employment start month                           | Integer          |
| `date_to`          | Cleaned    | Employment end date                              | String (date)    |
| `date_to_year`     | Cleaned    | Employment end year                              | Integer          |
| `date_to_month`    | Cleaned    | Employment end month                             | Integer          |
| `company_url`      | Raw        | Employer's professional network profile URL      | String           |
| `company_name`     | Raw        | Employer company                                 |                  |
| `title`            | Raw        | Job title                                        | String           |
| `department`       | Enriched   | Associated department                            | String           |
| `management_level` | Enriched   | Management level                                 | String           |
| `description`      | Cleaned    | Job description                                  | String           |
| `order_in_profile` | Raw        | Record order as seen on the employee's profile   | Integer          |
| `duration`         | Enriched   | Employment duration                              | String (date)    |
| `duration_months`  | Cleaned    | Employment duration in months                    | Integer          |
| `location`         | Cleaned    | Job/workplace location                           | String           |
| `company_logo_url` | –          | URL pointing to the logo of the company/employer | String           |

{% code title="Experience" %}

```json
"experience": [
    {
      "title": "Product Owner, Sr. Salesforce Administrator",
      "description": "Best practice declarative management of Salesforce for the organization. Responsible for security protocols, permissions and profiles and daily maintenance of Salesforce. Custom declarative development for the organization.",
      "order_in_profile": 9,
      "company_id": 9975614,
      "company_name": "Example Company",
      "company_url": "https://www.professional_network.com/company/example-company",
      "date_from": "2013-10-01",
      "date_from_year": 2013,
      "date_from_month": 10,
      "date_to": "2015-07-01",
      "date_to_year": 2015,
      "date_to_month": 7,
      "duration": "1 year 10 months",
      "duration_months": 22,
      "department": "Product",
      "management_level": "Senior",
      "location": "Jacksonville, Florida Area",
      "company_logo_url": "https://example.com/dms/image/v2/example/company-logo"
    }
],
```

{% endcode %}

<details>

<summary>Cleaning and enriching actions</summary>

| Data point                         | Cleaning/enriching action                                               |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `company_id`                       | Company ID from an active experience record from `member_experience`*.* |
| `job_title`                        | Special characters are removed.                                         |
| `total_experience_duration`        | Values converted to readable text.                                      |
| `total_experience_duration_months` | Field aggregated from `duration` values.                                |

</details>

***

{% hint style="info" %}
Information in the table below is enriched using Clean and Base Company datasets.
{% endhint %}

| Data point                                         | Description                                                                                                           | Data type        |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `experience`                                       | Employer (company) details                                                                                            | Array of objects |
| `company_type`                                     | Type                                                                                                                  | String           |
| `company_founded`                                  | Founding year                                                                                                         | String           |
| `company_followers_count`                          | Follower count                                                                                                        | Integer          |
| `company_website`                                  | Official website                                                                                                      | String           |
| `company_facebook_url`                             | Facebook profile URL                                                                                                  | Array of strings |
| `company_twitter_url`                              | Twitter profile URL                                                                                                   | Array of strings |
| `company_professional_network_url`                 | Professional network profile URL                                                                                      | String           |
| `company_size_range`                               | Size (as a range)                                                                                                     | String           |
| `company_size_employees_count`                     | Headcount                                                                                                             | Integer          |
| `company_industry`                                 | Associated industry                                                                                                   | String           |
| `company_location_hq_full_address`                 | Full address of company headquarters                                                                                  | String           |
| `company_location_hq_country`                      | Headquarters location (country)                                                                                       | String           |
| `company_location_hq_regions`                      | Headquarters location (regions)                                                                                       | Array of strings |
| `company_location_hq_country_iso2`                 | Headquarters location (country, ISO alpha-2 code)                                                                     | String           |
| `company_location_hq_country_iso3`                 | Headquarters location (country, ISO alpha-3 code)                                                                     | String           |
| `company_location_hq_city`                         | Headquarters location (city)                                                                                          | String           |
| `company_location_hq_state`                        | Headquarters location (state)                                                                                         | String           |
| `company_location_hq_street`                       | Headquarters location (street)                                                                                        | String           |
| `company_location_hq_zipcode`                      | Headquarters location (zipcode)                                                                                       | String           |
| `company_last_updated`                             | The last update date of the company profile                                                                           | String           |
| `company_categories_and_keywords`                  | Categories and keywords assigned to the profile                                                                       | Array of strings |
| `company_stock_ticker`                             | Stock ticker                                                                                                          | Array of strings |
| `company_is_b2b`                                   | <p>Marks if the company sells B2B or B2C products<br><code>1</code> – b2b company<br><code>0</code> – b2c company</p> | Integer          |
| `company_annual_revenue`                           | Annual revenue                                                                                                        | Integer          |
| `company_annual_revenue_currency`                  | Annual revenue currency                                                                                               | String           |
| `company_employees_count_change_yearly_percentage` | Percentage of employee count change                                                                                   | String           |
| `company_last_funding_round_announced_date`        | Date of last funding round                                                                                            | String (date)    |
| `company_last_funding_round_amount_raised`         | Amount of last funding round                                                                                          | Integer          |

{% code title="Experience + company" %}

```json
  "experience": [
    {
      "company_type": "Privately Held",
      "company_founded": "1939",
      "company_followers_count": 256699,
      "company_website": "www.example-company.com",
      "company_facebook_url": [
        "https://www.facebook.com/example-company"
      ],
      "company_twitter_url": [
        "https://www.twitter.com/example-company"
      ],
      "company_professional_network_url": "https://www.professional_network.com/company/example-company",
      "company_size_range": "5001-10,000 employees",
      "company_size_employees_count": 4488,
      "company_industry": "Truck Transportation",
      "company_location_hq_full_address": "15047; Lima, Lima Perú, PE",
      "company_location_hq_country": "Peru",
      "company_location_hq_regions": [
        "Americas",
        "Latin America and the Caribbean",
        "South America",
        "AMER"
      ],
      "company_location_hq_country_iso2": "PE",
      "company_location_hq_country_iso3": "PER",
      "company_location_hq_city": "Lima",
      "company_location_hq_state": "Example State",
      "company_location_hq_street": "Example Street",
      "company_location_hq_zipcode": "0033",
      "company_last_updated": "2024-08-29",
      "company_categories_and_keywords": [
        "Logistics"
      ],
      "company_stock_ticker": [
        "EXMP"
      ],
      "company_is_b2b": 1,
      "company_annual_revenue": 2500000000,
      "company_annual_revenue_currency": "$",
      "company_employees_count_change_yearly_percentage": 9.463414634146341,
      "company_last_funding_round_announced_date": "2023-06-05",
      "company_last_funding_round_amount_raised": 15600000
    }
  ]
```

{% endcode %}

***

| Data point         | Processing | Description                                                                                                  | Data type |
| ------------------ | ---------- | ------------------------------------------------------------------------------------------------------------ | --------- |
| `department`       | Enriched   | Departments derived from the `job_title`                                                                     | String    |
| `management_level` | Enriched   | Management levels identified from the `job_title`                                                            | String    |
| `is_working`       | Enriched   | <p>Current employment marker<code>1</code> – Currently employed<br><code>0</code> – Currently unemployed</p> | Boolean   |

{% code title="Experience" %}

```json
"department": "Project",
"management_level": "Other",
"is_working": 1
```

{% endcode %}

<details>

<summary>Enriching actions</summary>

| Data point         | Cleaning/enriching action                                         |
| ------------------ | ----------------------------------------------------------------- |
| `department`       | Enriched with our ML model.                                       |
| `management_level` | Enriched with our ML model.                                       |
| `is_working`       | Based on `date_to` and `date_from` values of employee experience. |

</details>

***

## Education

| Data point                 | Processing | Description                                                                                     | Data type        |
| -------------------------- | ---------- | ----------------------------------------------------------------------------------------------- | ---------------- |
| `education`                |            | Education details                                                                               | Array of objects |
| `major`                    | Cleaned    | Field of study                                                                                  | String           |
| `title`                    | Cleaned    | Educational institution                                                                         | String           |
| `date_to`                  | Cleaned    | Graduation date                                                                                 | Integer          |
| `date_from`                | Cleaned    | Enrolment date                                                                                  | Integer          |
| `institution_url`          | Cleaned    | Institution's profile URL                                                                       | String           |
| institution\_logo\_url     | –          | URL pointing to the logo of the educational institution (university, school, training provider) | String           |
| `description`              | Cleaned    | Education description                                                                           | String           |
| `activities_and_societies` | Cleaned    | Details about activities and societies                                                          | String           |

{% code title="Education" %}

```json
 "education": [
        {
            "major": "Associate's degree, Business Administration and Management, General",
            "title": "Example College",
            "date_to": "1997",
            "date_from": "1996",
            "institution_url": "https://www.professional_network.com/school/example-college",
            "institution_logo_url": "https://example.com/dms/image/v2/example/institution-logo",
            "description": "Attended Business College from 1996 to 1997",
            "activities_and_societies": "Activities and Societies: Chess"
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point                 | Cleaning action                                                                                                                                                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`                    | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Values are capitalized.</li></ul>                                                               |
| `major`                    | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                                                                                   |
| `date_from`                | Value is converted to the yyyy format.                                                                                                                                                                                                                 |
| `date_to`                  | Value is converted to the yyyy format.                                                                                                                                                                                                                 |
| `institution_url`          | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                                                                                   |
| `description`              | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Text styling tags are removed;</li><li>Multiple spaces are replaced with single ones.</li></ul> |
| `activities_and_societies` | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Text styling tags are removed;</li><li>Multiple spaces are replaced with single ones.</li></ul> |

</details>

***

## Hidden collections

| Data point  | Description                                                                                                                                                                                                                                                                                             | Data type |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `is_hidden` | <p>Marks if the profile has a hidden education/experience collection.</p><p><code>0</code> – education/experience information was available at the time of profile scraping<br><code>1</code> – education/experience information was <strong>not</strong> available at the time of profile scraping</p> | Integer   |

{% tabs %}
{% tab title="is\_hidden + experience" %}
{% code title="is\_hidden + experience" %}

```json
"experience": [
    {
        "title": "IT Project Manager",
        "description": "Lead cross-functional teams to deliver complex software solutions on time and within budget, overseeing all phases of project lifecycle from conception to deployment.",
        "order_in_profile": 1,
        "company_id": 11110108,
        "company_name": "Example Company",
        "professional_network_company_url": "https://www.professional_network.com/company/example-company",
        "date_from": "2022-06-01",
        "date_to": null,
        "duration": "1 year"
    }
],
"is_hidden": 0,
```

{% endcode %}
{% endtab %}

{% tab title="is\_hidden + education" %}
{% code title="is\_hidden + education" %}

```json
"education": [
    {
        "title": "Massachusetts Institute of Technology",
        "major": "Master of Science - MS, Information Technology Project Management",
        "date_from": 2021,
        "date_to": 2022
    }
],
"is_hidden": 0,
```

{% endcode %}
{% endtab %}
{% endtabs %}

***

## Location

| Data point               | Processing | Description                                          | Data type        |
| ------------------------ | ---------- | ---------------------------------------------------- | ---------------- |
| `location_raw_address`   | Cleaned    | Associated location                                  | String           |
| `location_country`       | Cleaned    | Parsed country                                       | String           |
| `location_regions`       | Cleaned    | Geographical regions parsed from associated location | Array of strings |
| `location_city`          | Cleaned    | Employee location city                               | String           |
| `location_state`         | Cleaned    | Employee location state                              | String           |
| `location_country_iso_2` | –          | ISO 2-letter code of the location country            | String           |
| `location_country_iso_3` | –          | ISO 3-letter code of the location country            | String           |

{% code title="Location" %}

```json
"location_raw_address": "Nashville Metropolitan Area United States",
"location_country": "United States",
"location_regions": [
        "AMER",
        "Northern America"
    ],
"location_city": "Nashville",
"location_state": "Tennessee",
"location_country_iso_2": "US",
"location_country_iso_3": "USA"
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point             | Cleaning action                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `location_raw_address` | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Special trailed characters are trimmed;</li><li>Value is set to <code>None</code> if it is shorter than three characters;</li><li>The value of <code>member\_location\_country</code> is added at the end of the string.</li></ul> |
| `location_country`     | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                                                                                                                                                                                                                      |

</details>

***

## Recommendations and connections

| Data point              | Processing | Description                            | Data type        |
| ----------------------- | ---------- | -------------------------------------- | ---------------- |
| `recommendations`       | Cleaned    | Recommendations from other users       | Array of objects |
| `recommendation`        | Cleaned    | Recommendation text                    | String           |
| `referee_name`          | Raw        | Referee's name                         | String           |
| `referee_url`           | Raw        | Referee's profile URL                  | String           |
| `recommendations_count` | Cleaned    | Number of received recommendations     | Integer          |
| `connections_count`     | Raw        | Number of connections with other users | Integer          |

{% code title="Recommendations and connections" %}

```json
"recommendations": [
    {
      "recommendation": "“John was a great asset in collaborating the tasks in different departments to produce the same goal. He was great at providing advice and asking questions to avoid even a tiny error during the process. Great to work with him!”",
      "referee_name": "Marry Moe",
      "referee_url": "www.professional_network.com/in/marry-moe",
      "order_in_profile": 1
    }
  ],
  "recommendations_count": 1,
  "connections_count": 65535,
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point              | Cleaning action                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `recommendations`       | Deleted rows are filtered out.                                                                                                                                                                                                                                                                                                                                                           |
| `recommendation`        | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Value is set to <code>None</code> if it is shorter than three characters;</li><li>Text styling tags are removed;</li><li>Multiple spaces are replaced with single ones;</li><li>Empty recommendations are filtered out.</li></ul> |
| `recommendations_count` | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li><code>None</code> values are replaced with <code>0</code> and made an integer.</li></ul>                                                                                                                                          |

</details>

***

## Languages

| Data point         | Processing | Description                 | Data type        |
| ------------------ | ---------- | --------------------------- | ---------------- |
| `languages`        |            | Language knowledge          | Array of objects |
| `language`         | Cleaned    | Language                    | String           |
| `proficiency`      | Cleaned    | Language proficiency        | String           |
| `order_in_profile` | Raw        | Record order in the section | Integer          |

{% code title="Languages" %}

```json
"languages": [
        {
            "language": "English",
            "proficiency": "Intermediate",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point    | Cleaning action                                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------------------------------- |
| `language`    | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `proficiency` | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |

</details>

***

## Certifications

| Data point             | Processing | Description                                                                             | Data type        |
| ---------------------- | ---------- | --------------------------------------------------------------------------------------- | ---------------- |
| `certifications`       |            | Held certifications                                                                     | Array of objects |
| `title`                | Cleaned    | Certificate title                                                                       | String           |
| `issuer`               | Cleaned    | Certificate issuer                                                                      | String           |
| `credential_id`        | Cleaned    | Record order in the section                                                             | Integer          |
| `certificate_url`      | Cleaned    | Certificate URL                                                                         | String           |
| `certificate_logo_url` | –          | URL pointing to the logo of the certification provider (AWS, Microsoft, Coursera, etc.) | String           |
| `date_from`            | Cleaned    | Issue date                                                                              | String           |
| `date_to`              | Cleaned    | Expiration date                                                                         | String           |
| `issuer_url`           | Cleaned    | Issuer profile URL                                                                      | String           |
| `order_in_profile`     | Raw        | Section record order                                                                    | Integer          |
| `date_from_year`       | Cleaned    | Issue year                                                                              | Integer          |
| `date_from_month`      | Cleaned    | Issue month                                                                             | Integer          |
| `date_to_year`         | Cleaned    | Expiration year                                                                         | Integer          |
| `date_to_month`        | Cleaned    | Expiration month                                                                        | Integer          |

{% code title="Certifications" %}

```json
"certifications": [
        {
            "title": "Yellow Certificate",
            "issuer": "Example Studio",
            "credential_id": 3344,
            "certificate_url": "http://example-studio.com/public_profile_certification-title",
            "certificate_logo_url": "https://example.com/dms/image/v2/example/certificate-logo",
            "date_from": "2020-08-01",
            "date_from_year": 2020,
            "date_from_month": 8,
            "date_to": "2023-08-01",
            "date_to_year": 2023,
            "date_to_year": 8,
            "issuer_url": "https://www.professional_network.com/company/example-studio",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point                                                            | Cleaning action                                                                                                      |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `title`                                                               | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `issuer`                                                              | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `date_from`                                                           | Value is converted to the *yyyy-mm-dd* format.                                                                       |
| `date_to`                                                             | Value is converted to the *yyyy-mm-dd* format.                                                                       |
| `issuer_url`                                                          | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| <p><code>date\_from\_year</code><br><code>date\_to\_year</code></p>   | Year value from `date` is converted to an integer.                                                                   |
| <p><code>date\_from\_month</code><br><code>date\_to\_month</code></p> | Month value from `date` is converted to an integer.                                                                  |

</details>

***

## Courses

| Data point         | Processing | Description                 | Data type        |
| ------------------ | ---------- | --------------------------- | ---------------- |
| `courses`          |            | Attended courses            | Array of objects |
| `organizer`        | Cleaned    | Course organizer            | String           |
| `title`            | Cleaned    | Course title                | String           |
| `order_in_profile` | Raw        | Record order in the section | Integer          |

{% code title="Courses" %}

```json
 "courses": [
        {
            "organizer": "Example Academy",
            "title": "Microsoft Certified Excel Expert",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point  | Cleaning action                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `organizer` | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `title`     | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |

</details>

***

## Awards

| Data point         | Processing | Description          | Data type        |
| ------------------ | ---------- | -------------------- | ---------------- |
| `awards`           |            | Held awards          | Array of objects |
| `title`            | Cleaned    | Award                | String           |
| `issuer`           | Cleaned    | Award issuer         | String           |
| `description`      | Cleaned    | Award description    | String           |
| `date`             | Cleaned    | Issue date           | String           |
| `order_in_profile` | Raw        | Section record order | Integer          |
| `date_year`        | Cleaned    | Issue year           | Integer          |
| `date_month`       | Cleaned    | Issue month          | Integer          |

{% code title="Awards" %}

```json
"awards": [
        {
            "title": "Certified in Example Management",
            "issuer": "Example Association",
            "description": "Certification in Example Management",
            "date": "2011-08-01",
            "order_in_profile": 4,
            "date_year": 2011,
            "date_month": 8
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point   | Cleaning action                                                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`      | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Values are capitalized.</li></ul> |
| `issuer`     | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                     |
| `date`       | Value is converted to the *yyyy-mm-dd* forma&#x74;*.*                                                                                                                                    |
| `date_year`  | Year value from `date` is converted to an integer.                                                                                                                                       |
| `date_month` | Month value from `date` is converted to an integer.                                                                                                                                      |

</details>

***

## Activity

| Data point         | Processing | Description                                    | Data type        |
| ------------------ | ---------- | ---------------------------------------------- | ---------------- |
| `activity`         |            | Interaction with posts on Professional network | Array of objects |
| `activity_url`     | Raw        | Post URL                                       | String           |
| `title`            | Cleaned    | Post title                                     | String           |
| `action`           | Cleaned    | Interaction type                               | String           |
| `order_in_profile` | Raw        | Section record order                           | Integer          |

{% code title="Activity" %}

```json
"activity": [
        {
            "activity_url": "https://www.professional_network.com/posts/example-company-post1",
            "title": "Example Company would like to introduce our \"Team Spotlight”, John Doe @Example Company #example #company",
            "action": "Liked by",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point                    | Cleaning action                                                                                                                                                                                                                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <p><code>title</code><br></p> | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Text styling tags removed;</li><li>Multiple spaces are replaced with single ones.</li></ul> |

</details>

***

## Organizations

| Data point         | Description                                                | Data type        |
| ------------------ | ---------------------------------------------------------- | ---------------- |
| `organizations`    | Memberships in organizations                               | Array of structs |
| `organization`     | Organization title                                         | String           |
| `position`         | Position in the organization                               | String           |
| `description`      | Description of the activity/experience in the organization | String           |
| `date_from`        | Membership start date                                      | String           |
| `date_from_year`   | Membership start year                                      | Integer          |
| `date_from_month`  | Membership start month                                     | Integer          |
| `date_to`          | Membership end date                                        | String           |
| `date_to_year`     | Membership end year                                        | Integer          |
| `date_to_month`    | Membership end month                                       | Integer          |
| `order_in_profile` | The exact position of the organization in the profile      | Integer          |

{% code title="Organizations" %}

```json
  "organizations": [
    {
      "organization": "Example Organization",
      "position": "Lead Software Engineer",
      "description": "Led a team of developers providing great services.",
      "date_from": "2019-06",
      "date_from_year": 2019,
      "date_from_month": 6,
      "date_to": "2023-09",
      "date_to_year": 2023,
      "date_to_month": 9,
      "order_in_profile": 1
    }
  ],
```

{% endcode %}

***

## Patents

| Data point                     | Description                                     | Data type        |
| ------------------------------ | ----------------------------------------------- | ---------------- |
| `patents`                      | Authored patents                                | Array of structs |
| `title`                        | Patent title                                    | String           |
| `status`                       | Patent status                                   | String           |
| `inventors`                    | Inventors of the patent                         | Array of structs |
| `full_name`                    | Full name of the inventor                       | String           |
| `profile_url`                  | Profile URL                                     | String           |
| `order_in_profile`             | Order in profile                                | Integer          |
| `date`                         | Patent filing date                              | String           |
| `date_year`                    | Filling year                                    | Integer          |
| `date_month`                   | Filling month                                   | Integer          |
| `date_day`                     | Filling day                                     | Integer          |
| `patent_url`                   | Patent URL                                      | String           |
| `description`                  | Patent description                              | String           |
| `patent_or_application_number` | Patent or application number                    | String           |
| `order_in_profile`             | The exact position of the patent in the profile | Integer          |

{% code title="Patents" %}

```json
  "patents": [
    {
      "title": "Data Synchronization System",
      "status": "Granted",
      "inventors": [
        {
          "full_name": "John Doe",
          "profile_url": "https://www.professional-network.com/profile/johndoe",
          "order_in_profile": 1
        },
        {
          "full_name": "Jane Smith",
          "profile_url": "https://www.professional-network.com/profile/janesmith",
          "order_in_profile": 2
        }
      ],
      "date": "2022-01-01",
      "date_year": 2022,
      "date_month": 1,
      "date_day": 1,
      "patent_url": "https://wwww.patents.example.com/US1234567",
      "description": "A method for efficient synchronization of distributed systems in real-time environments.",
      "patent_or_application_number": "US1234567B2",
      "order_in_profile": 1
    }
```

{% endcode %}

***

## Publications

| Data point         | Description                                          | Data type        |
| ------------------ | ---------------------------------------------------- | ---------------- |
| `publications`     | Memberships in organizations                         | Array of structs |
| `title`            | Publication title                                    | String           |
| `publisher`        | Publisher name                                       | String           |
| `date`             | Publication release date                             | String           |
| `date_year`        | Release year                                         | Integer          |
| `date_month`       | Release month                                        | Integer          |
| `date_day`         | Release day                                          | Integer          |
| `description`      | Publication description                              | String           |
| `authors`          | Authors of the publication                           | Array of structs |
| `full_name`        | Full name of the author                              | String           |
| `profile_url`      | Profile URL                                          | String           |
| `order_in_profile` | Order in the profile                                 | Integer          |
| `publication_url`  | Publication website URL                              | String           |
| `order_in_profile` | The exact position of the publication in the profile | Integer          |

{% code title="Publications" %}

```json
   "publications": [
    {
      "title": "Microservices Architecture in Cloud Environments",
      "publisher": "Journal of Software Systems",
      "date": "2024-08-01",
      "date_year": 2024,
      "date_month": 8,
      "date_day": 1,
      "description": "An in-depth analysis of architectural patterns and scalability challenges in cloud-native microservices.",
      "authors": [
        {
          "full_name": "John Doe",
          "profile_url": "https://www.professional-network.com/profile/johndoe",
          "order_in_profile": 1
        }
      ],
      "publication_url": "https://www.publications.example.com/microservices-architecture",
      "order_in_profile": 1
    }
  ]
}
```

{% endcode %}


# Data Dictionary: Clean Employee API

Data dictionary for data retrieved using Clean Employee API endpoints.\
This data dictionary shows all available data points, explains their values, and provides data samples from the Clean Employee API data.

{% tabs %}
{% tab title="Data points per category" %}

1. [Metadata](#metadata)
2. [Identifiers](#identifiers)
3. [Skills](#skills)
4. [Experience](#experience)
5. [Education](#education)
6. [Hidden collections](#hidden-collections)
7. [Location](#location)
8. [Recommendations and connections](#recommendations-and-connections)
9. [Languages](#languages)
10. [Certifications](#certifications)
11. [Courses](#courses)
12. [Awards](#awards)
13. [Activity](#activity)
14. [Organizations](#organizations)
15. [Patents](#patents)
16. [Publication](#publications)
    {% endtab %}
    {% endtabs %}

{% hint style="info" %}
The data provided in the samples is strictly intended for illustrative purposes, allowing you to visualize its appearance and format.
{% endhint %}

## Metadata

| Data point     | Processing | Description                                                                                                                        | Data type |
| -------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `last_updated` | Cleaned    | Date the record was last updated                                                                                                   | String    |
| `is_deleted`   | Raw        | <p>Indicates whether the profile was accessible:<br><code>1</code> – deleted or private<br><code>0</code> – publicly available</p> | Integer   |

{% code title="Meta data" %}

```json
"last_updated": "2023-07-29",
"is_deleted": 0
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point     | Cleaning action                                |
| -------------- | ---------------------------------------------- |
| `last_updated` | Value is converted to the *yyyy-mm-dd* format. |

</details>

***

## Identifiers

| Data point                      | Processing | Description                                        | Data type        |
| ------------------------------- | ---------- | -------------------------------------------------- | ---------------- |
| `id`                            | Raw        | Employee record identification key in our database | Integer          |
| `full_name`                     | Cleaned    | Full name                                          | String           |
| `name_first`                    | Raw        | First name                                         | String           |
| `name_middle`                   | Enriched   | Middle name                                        | String           |
| `name_last`                     | Enriched   | Last name                                          | String           |
| `websites_professional_network` | Raw        | Professional network profile URL                   | String           |
| `shorthand_names`               | Raw        | Historical shorthand name list                     | Array of strings |
| `picture_url`                   | Raw        | Profile picture URL                                | String           |
| `follower_count`                | Raw        | Profile follower count                             | Integer          |
| `public_profile_id`             | Raw        | Publicly provided employee URN                     | String           |

{% code title="Identifiers" %}

```json
{
  "id": 4290,
  "full_name": "John Leonardo Doe",
  "name_first": "John",
  "name_middle": "Leonardo",
  "name_last": "Doe",
  "websites_professional_network": "https://www.professional_network.com/in/john-leonardo-doe",
  "shorthand_names": [
    "john-leonardo-doe"
  ],
  "picture_url": "https://static.lnk.com/sc/h/9c8pery4andzj6ohjkjp54ma2",
  "follower_count": 445,
  "public_profile_id": "123456789"
}
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point    | Cleaning action                                                                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `full_name`   | <ul><li>Special characters/emojis are removed;</li><li>Any words that follow a comma or in parentheses are removed;</li><li>Titles (preceding or following the name) are removed.</li></ul> |
| `name_middle` | Parsed from `member_full_name`*.*                                                                                                                                                           |
| `name_last`   | Parsed from `member_full_name`*.*                                                                                                                                                           |

</details>

***

## Skills

| Data point | Processing | Description | Data type        |
| ---------- | ---------- | ----------- | ---------------- |
| `skills`   | Enriched   | Skill list  | Array of strings |

{% code title="Skills" %}

```json
"skills": [
        "3d",
        "3d printing",
        "creative",
        "design",
        "electronics",
        "photography",
        "programming"
    ]
```

{% endcode %}

<details>

<summary>Enriching action</summary>

| Data point | Enriching action                                              |
| ---------- | ------------------------------------------------------------- |
| `skills`   | Enriched with our ML model from different description fields. |

</details>

***

## Experience

| Data point                         | Processing | Description                                                                                                                                                                                                                                                                                                                                                                                                              | Data type |
| ---------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------- |
| `description`                      | Raw        | Job position description                                                                                                                                                                                                                                                                                                                                                                                                 | String    |
| `company_id`                       | Enriched   | Employer's identification key                                                                                                                                                                                                                                                                                                                                                                                            | Integer   |
| `headline`                         | Raw        | Title found in the profile headline                                                                                                                                                                                                                                                                                                                                                                                      | String    |
| `generated_headline`               | Raw        | <p>A user-written headline that can be found in web search, <code>also viewed</code> and other publicly available spaces.<br>It serves the same purpose as the <code>title</code> but is derived from a different source, potentially providing more accurate and up-to-date profile information.<br>This field <strong>should be used in place</strong> <code>title</code> as it reflects the latest user activity.</p> | String    |
| `job_title`                        | Cleaned    | Current job position title                                                                                                                                                                                                                                                                                                                                                                                               | String    |
| `is_decision_maker`                | Enriched   | <p>Indicates whether the employee is a decision-maker based on <code>job\_title</code><br><code>1</code> – Employee is marked a decision-maker in the current role<br><code>0</code> – Employee is not marked a decision-maker in the current role</p>                                                                                                                                                                   | Integer   |
| `job_description`                  | Raw        | Current job position description                                                                                                                                                                                                                                                                                                                                                                                         | String    |
| `total_experience_duration`        | Enriched   | <p>Summed up experience.<br>Converted to Professional network-like text, e.g.,<code>2 Years 11 Months</code></p>                                                                                                                                                                                                                                                                                                         | String    |
| `total_experience_duration_months` | Enriched   | Summed up experience (displayed as months)                                                                                                                                                                                                                                                                                                                                                                               | Integer   |

{% code title="Experience" %}

```json
"company_id": 10101010,
"description": "Examples Engineer, with a Master's Degree in Examples.",
"headline": "Examples Engineer @ Example Company",
"generated_headline": "Examples Engineer @ Example Company",
"job_title": "Examples Engineer",
"job_description": "Advice on the Examples generation.\\\\nWe develop Examples Modeling and Custom Examples",
"total_experience_duration": "2 Years 11 Months"
"total_experience_duration_months": 35, 
```

{% endcode %}

<details>

<summary>Cleaning and enriching actions</summary>

| Data point                         | Cleaning/enriching action                                               |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `company_id`                       | Company ID from an active experience record from `member_experience`*.* |
| `job_title`                        | Special characters are removed.                                         |
| `date_from`                        | -Value is converted to the `yyyy-mm-dd` format.                         |
| `total_experience_duration`        | Values converted to readable text.                                      |
| `total_experience_duration_months` | Field aggregated from `duration` values.                                |

</details>

***

{% hint style="warning" %}
The `experience` table is mapped with our historical data due to source's policy of hiding the work experience on certain employees' profiles.
{% endhint %}

| Data point         | Processing | Description                                      | Data type        |
| ------------------ | ---------- | ------------------------------------------------ | ---------------- |
| `experience`       | -          | Work experience details                          | Array of objects |
| `company_id`       | Raw        | Workplace (company) identifier in our database   | Integer          |
| `date_from`        | Cleaned    | Employment start date                            | String (date)    |
| `date_from_year`   | Cleaned    | Employment start year                            | Integer          |
| `date_from_month`  | Cleaned    | Employment start month                           | Integer          |
| `date_to`          | Cleaned    | Employment end date                              | String (date)    |
| `date_to_year`     | Cleaned    | Employment end year                              | Integer          |
| `date_to_month`    | Cleaned    | Employment end month                             | Integer          |
| `company_url`      | Raw        | Employer's professional network profile URL      | String           |
| `company_name`     | Raw        | Employer company                                 |                  |
| `title`            | Raw        | Job title                                        | String           |
| `department`       | Enriched   | Associated department                            | String           |
| `management_level` | Enriched   | Management level                                 | String           |
| `description`      | Cleaned    | Job description                                  | String           |
| `order_in_profile` | Raw        | Record order as seen on the employee's profile   | Integer          |
| `duration`         | Enriched   | Employment duration                              | String (date)    |
| `duration_months`  | Cleaned    | Employment duration in months                    | Integer          |
| `location`         | Cleaned    | Job/workplace location                           | String           |
| `company_logo_url` | –          | URL pointing to the logo of the company/employer | String           |

{% code title="Experience" %}

```json
"experience": [
    {
      "title": "Product Owner, Sr. Salesforce Administrator",
      "description": "Best practice declarative management of Salesforce for the organization. Responsible for security protocols, permissions and profiles and daily maintenance of Salesforce. Custom declarative development for the organization.",
      "order_in_profile": 9,
      "company_id": 9975614,
      "company_name": "Example Company",
      "company_url": "https://www.professional_network.com/company/example-company",
      "date_from": "2013-10-01",
      "date_from_year": 2013,
      "date_from_month": 10,
      "date_to": "2015-07-01",
      "date_to_year": 2015,
      "date_to_month": 7,
      "duration": "1 year 10 months",
      "duration_months": 22,
      "department": "Product",
      "management_level": "Senior",
      "location": "Jacksonville, Florida Area",
      "company_logo_url": "https://example.com/dms/image/v2/example/company-logo"
    }
],
```

{% endcode %}

<details>

<summary>Cleaning and enriching actions</summary>

| Data point                         | Cleaning/enriching action                                               |
| ---------------------------------- | ----------------------------------------------------------------------- |
| `company_id`                       | Company ID from an active experience record from `member_experience`*.* |
| `job_title`                        | Special characters are removed.                                         |
| `total_experience_duration`        | Values converted to readable text.                                      |
| `total_experience_duration_months` | Field aggregated from `duration` values.                                |

</details>

***

{% hint style="info" %}
Information in the table below is enriched using Clean and Base Company datasets.
{% endhint %}

| Data point                                         | Description                                                                                                           | Data type        |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------- |
| `experience`                                       | Employer (company) details                                                                                            | Array of objects |
| `company_type`                                     | Type                                                                                                                  | String           |
| `company_founded`                                  | Founding year                                                                                                         | String           |
| `company_followers_count`                          | Follower count                                                                                                        | Integer          |
| `company_website`                                  | Official website                                                                                                      | String           |
| `company_facebook_url`                             | Facebook profile URL                                                                                                  | Array of strings |
| `company_twitter_url`                              | Twitter profile URL                                                                                                   | Array of strings |
| `company_professional_network_url`                 | Professional network profile URL                                                                                      | String           |
| `company_size_range`                               | Size (as a range)                                                                                                     | String           |
| `company_size_employees_count`                     | Headcount                                                                                                             | Integer          |
| `company_industry`                                 | Associated industry                                                                                                   | String           |
| `company_location_hq_full_address`                 | Full address of company headquarters                                                                                  | String           |
| `company_location_hq_country`                      | Headquarters location (country)                                                                                       | String           |
| `company_location_hq_regions`                      | Headquarters location (regions)                                                                                       | Array of strings |
| `company_location_hq_country_iso2`                 | Headquarters location (country, ISO alpha-2 code)                                                                     | String           |
| `company_location_hq_country_iso3`                 | Headquarters location (country, ISO alpha-3 code)                                                                     | String           |
| `company_location_hq_city`                         | Headquarters location (city)                                                                                          | String           |
| `company_location_hq_state`                        | Headquarters location (state)                                                                                         | String           |
| `company_location_hq_street`                       | Headquarters location (street)                                                                                        | String           |
| `company_location_hq_zipcode`                      | Headquarters location (zipcode)                                                                                       | String           |
| `company_last_updated`                             | The last update date of the company profile                                                                           | String           |
| `company_categories_and_keywords`                  | Categories and keywords assigned to the profile                                                                       | Array of strings |
| `company_stock_ticker`                             | Stock ticker                                                                                                          | Array of strings |
| `company_is_b2b`                                   | <p>Marks if the company sells B2B or B2C products<br><code>1</code> – b2b company<br><code>0</code> – b2c company</p> | Integer          |
| `company_annual_revenue`                           | Annual revenue                                                                                                        | Integer          |
| `company_annual_revenue_currency`                  | Annual revenue currency                                                                                               | String           |
| `company_employees_count_change_yearly_percentage` | Percentage of employee count change                                                                                   | String           |
| `company_last_funding_round_announced_date`        | Date of last funding round                                                                                            | String (date)    |
| `company_last_funding_round_amount_raised`         | Amount of last funding round                                                                                          | Integer          |

{% code title="Experience + company" %}

```json
  "experience": [
    {
      "company_type": "Privately Held",
      "company_founded": "1939",
      "company_followers_count": 256699,
      "company_website": "www.example-company.com",
      "company_facebook_url": [
        "https://www.facebook.com/example-company"
      ],
      "company_twitter_url": [
        "https://www.twitter.com/example-company"
      ],
      "company_professional_network_url": "https://www.professional_network.com/company/example-company",
      "company_size_range": "5001-10,000 employees",
      "company_size_employees_count": 4488,
      "company_industry": "Truck Transportation",
      "company_location_hq_full_address": "15047; Lima, Lima Perú, PE",
      "company_location_hq_country": "Peru",
      "company_location_hq_regions": [
        "Americas",
        "Latin America and the Caribbean",
        "South America",
        "AMER"
      ],
      "company_location_hq_country_iso2": "PE",
      "company_location_hq_country_iso3": "PER",
      "company_location_hq_city": "Lima",
      "company_location_hq_state": "Example State",
      "company_location_hq_street": "Example Street",
      "company_location_hq_zipcode": "0033",
      "company_last_updated": "2024-08-29",
      "company_categories_and_keywords": [
        "Logistics"
      ],
      "company_stock_ticker": [
        "EXMP"
      ],
      "company_is_b2b": 1,
      "company_annual_revenue": 2500000000,
      "company_annual_revenue_currency": "$",
      "company_employees_count_change_yearly_percentage": 9.463414634146341,
      "company_last_funding_round_announced_date": "2023-06-05",
      "company_last_funding_round_amount_raised": 15600000
    }
  ]
```

{% endcode %}

***

| Data point         | Processing | Description                                                                                                  | Data type |
| ------------------ | ---------- | ------------------------------------------------------------------------------------------------------------ | --------- |
| `department`       | Enriched   | Departments derived from the `job_title`                                                                     | String    |
| `management_level` | Enriched   | Management levels identified from the `job_title`                                                            | String    |
| `is_working`       | Enriched   | <p>Current employment marker<code>1</code> – Currently employed<br><code>0</code> – Currently unemployed</p> | Boolean   |

{% code title="Experience" %}

```json
"department": "Project",
"management_level": "Other",
"is_working": 1
```

{% endcode %}

<details>

<summary>Enriching actions</summary>

| Data point         | Cleaning/enriching action                                         |
| ------------------ | ----------------------------------------------------------------- |
| `department`       | Enriched with our ML model.                                       |
| `management_level` | Enriched with our ML model.                                       |
| `is_working`       | Based on `date_to` and `date_from` values of employee experience. |

</details>

***

## Education

| Data point                 | Processing | Description                                                                                     | Data type        |
| -------------------------- | ---------- | ----------------------------------------------------------------------------------------------- | ---------------- |
| `education`                |            | Education details                                                                               | Array of objects |
| `major`                    | Cleaned    | Field of study                                                                                  | String           |
| `title`                    | Cleaned    | Educational institution                                                                         | String           |
| `date_to`                  | Cleaned    | Graduation date                                                                                 | Integer          |
| `date_from`                | Cleaned    | Enrolment date                                                                                  | Integer          |
| `institution_url`          | Cleaned    | Institution's profile URL                                                                       | String           |
| institution\_logo\_url     | –          | URL pointing to the logo of the educational institution (university, school, training provider) | String           |
| `description`              | Cleaned    | Education description                                                                           | String           |
| `activities_and_societies` | Cleaned    | Details about activities and societies                                                          | String           |

{% code title="Education" %}

```json
 "education": [
        {
            "major": "Associate's degree, Business Administration and Management, General",
            "title": "Example College",
            "date_to": "1997",
            "date_from": "1996",
            "institution_url": "https://www.professional_network.com/school/example-college",
            "institution_logo_url": "https://example.com/dms/image/v2/example/institution-logo",
            "description": "Attended Business College from 1996 to 1997",
            "activities_and_societies": "Activities and Societies: Chess"
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point                 | Cleaning action                                                                                                                                                                                                                                        |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`                    | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Values are capitalized.</li></ul>                                                               |
| `major`                    | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                                                                                   |
| `date_from`                | Value is converted to the yyyy format.                                                                                                                                                                                                                 |
| `date_to`                  | Value is converted to the yyyy format.                                                                                                                                                                                                                 |
| `institution_url`          | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                                                                                   |
| `description`              | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Text styling tags are removed;</li><li>Multiple spaces are replaced with single ones.</li></ul> |
| `activities_and_societies` | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Text styling tags are removed;</li><li>Multiple spaces are replaced with single ones.</li></ul> |

</details>

***

## Hidden collections

| Data point  | Description                                                                                                                                                                                                                                                                                             | Data type |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `is_hidden` | <p>Marks if the profile has a hidden education/experience collection.</p><p><code>0</code> – education/experience information was available at the time of profile scraping<br><code>1</code> – education/experience information was <strong>not</strong> available at the time of profile scraping</p> | Integer   |

{% tabs %}
{% tab title="is\_hidden + experience" %}
{% code title="is\_hidden + experience" %}

```json
"experience": [
    {
        "title": "IT Project Manager",
        "description": "Lead cross-functional teams to deliver complex software solutions on time and within budget, overseeing all phases of project lifecycle from conception to deployment.",
        "order_in_profile": 1,
        "company_id": 11110108,
        "company_name": "Example Company",
        "professional_network_company_url": "https://www.professional_network.com/company/example-company",
        "date_from": "2022-06-01",
        "date_to": null,
        "duration": "1 year"
    }
],
"is_hidden": 0,
```

{% endcode %}
{% endtab %}

{% tab title="is\_hidden + education" %}
{% code title="is\_hidden + education" %}

```json
"education": [
    {
        "title": "Massachusetts Institute of Technology",
        "major": "Master of Science - MS, Information Technology Project Management",
        "date_from": 2021,
        "date_to": 2022
    }
],
"is_hidden": 0,
```

{% endcode %}
{% endtab %}
{% endtabs %}

***

## Location

| Data point               | Processing | Description                                          | Data type        |
| ------------------------ | ---------- | ---------------------------------------------------- | ---------------- |
| `location_raw_address`   | Cleaned    | Associated location                                  | String           |
| `location_country`       | Cleaned    | Parsed country                                       | String           |
| `location_regions`       | Cleaned    | Geographical regions parsed from associated location | Array of strings |
| `location_city`          | Cleaned    | Employee location city                               | String           |
| `location_state`         | Cleaned    | Employee location state                              | String           |
| `location_country_iso_2` | –          | ISO 2-letter code of the location country            | String           |
| `location_country_iso_3` | –          | ISO 3-letter code of the location country            | String           |

{% code title="Location" %}

```json
"location_raw_address": "Nashville Metropolitan Area United States",
"location_country": "United States",
"location_regions": [
        "AMER",
        "Northern America"
    ],
"location_city": "Nashville",
"location_state": "Tennessee",
"location_country_iso_2": "US",
"location_country_iso_3": "USA"
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point             | Cleaning action                                                                                                                                                                                                                                                                                                                                                                           |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `location_raw_address` | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Special trailed characters are trimmed;</li><li>Value is set to <code>None</code> if it is shorter than three characters;</li><li>The value of <code>member\_location\_country</code> is added at the end of the string.</li></ul> |
| `location_country`     | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                                                                                                                                                                                                                      |

</details>

***

## Recommendations and connections

| Data point              | Processing | Description                            | Data type        |
| ----------------------- | ---------- | -------------------------------------- | ---------------- |
| `recommendations`       | Cleaned    | Recommendations from other users       | Array of objects |
| `recommendation`        | Cleaned    | Recommendation text                    | String           |
| `referee_name`          | Raw        | Referee's name                         | String           |
| `referee_url`           | Raw        | Referee's profile URL                  | String           |
| `recommendations_count` | Cleaned    | Number of received recommendations     | Integer          |
| `connections_count`     | Raw        | Number of connections with other users | Integer          |

{% code title="Recommendations and connections" %}

```json
"recommendations": [
    {
      "recommendation": "“John was a great asset in collaborating the tasks in different departments to produce the same goal. He was great at providing advice and asking questions to avoid even a tiny error during the process. Great to work with him!”",
      "referee_name": "Marry Moe",
      "referee_url": "www.professional_network.com/in/marry-moe",
      "order_in_profile": 1
    }
  ],
  "recommendations_count": 1,
  "connections_count": 65535,
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point              | Cleaning action                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `recommendations`       | Deleted rows are filtered out.                                                                                                                                                                                                                                                                                                                                                           |
| `recommendation`        | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Value is set to <code>None</code> if it is shorter than three characters;</li><li>Text styling tags are removed;</li><li>Multiple spaces are replaced with single ones;</li><li>Empty recommendations are filtered out.</li></ul> |
| `recommendations_count` | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li><code>None</code> values are replaced with <code>0</code> and made an integer.</li></ul>                                                                                                                                          |

</details>

***

## Languages

| Data point         | Processing | Description                 | Data type        |
| ------------------ | ---------- | --------------------------- | ---------------- |
| `languages`        |            | Language knowledge          | Array of objects |
| `language`         | Cleaned    | Language                    | String           |
| `proficiency`      | Cleaned    | Language proficiency        | String           |
| `order_in_profile` | Raw        | Record order in the section | Integer          |

{% code title="Languages" %}

```json
"languages": [
        {
            "language": "English",
            "proficiency": "Intermediate",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point    | Cleaning action                                                                                                      |
| ------------- | -------------------------------------------------------------------------------------------------------------------- |
| `language`    | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `proficiency` | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |

</details>

***

## Certifications

| Data point             | Processing | Description                                                                             | Data type        |
| ---------------------- | ---------- | --------------------------------------------------------------------------------------- | ---------------- |
| `certifications`       |            | Held certifications                                                                     | Array of objects |
| `title`                | Cleaned    | Certificate title                                                                       | String           |
| `issuer`               | Cleaned    | Certificate issuer                                                                      | String           |
| `credential_id`        | Cleaned    | Record order in the section                                                             | Integer          |
| `certificate_url`      | Cleaned    | Certificate URL                                                                         | String           |
| `certificate_logo_url` | –          | URL pointing to the logo of the certification provider (AWS, Microsoft, Coursera, etc.) | String           |
| `date_from`            | Cleaned    | Issue date                                                                              | String           |
| `date_to`              | Cleaned    | Expiration date                                                                         | String           |
| `issuer_url`           | Cleaned    | Issuer profile URL                                                                      | String           |
| `order_in_profile`     | Raw        | Section record order                                                                    | Integer          |
| `date_from_year`       | Cleaned    | Issue year                                                                              | Integer          |
| `date_from_month`      | Cleaned    | Issue month                                                                             | Integer          |
| `date_to_year`         | Cleaned    | Expiration year                                                                         | Integer          |
| `date_to_month`        | Cleaned    | Expiration month                                                                        | Integer          |

{% code title="Certifications" %}

```json
"certifications": [
        {
            "title": "Yellow Certificate",
            "issuer": "Example Studio",
            "credential_id": 3344,
            "certificate_url": "http://example-studio.com/public_profile_certification-title",
            "certificate_logo_url": "https://example.com/dms/image/v2/example/certificate-logo",
            "date_from": "2020-08-01",
            "date_from_year": 2020,
            "date_from_month": 8,
            "date_to": "2023-08-01",
            "date_to_year": 2023,
            "date_to_year": 8,
            "issuer_url": "https://www.professional_network.com/company/example-studio",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point                                                            | Cleaning action                                                                                                      |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `title`                                                               | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `issuer`                                                              | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `date_from`                                                           | Value is converted to the *yyyy-mm-dd* format.                                                                       |
| `date_to`                                                             | Value is converted to the *yyyy-mm-dd* format.                                                                       |
| `issuer_url`                                                          | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| <p><code>date\_from\_year</code><br><code>date\_to\_year</code></p>   | Year value from `date` is converted to an integer.                                                                   |
| <p><code>date\_from\_month</code><br><code>date\_to\_month</code></p> | Month value from `date` is converted to an integer.                                                                  |

</details>

***

## Courses

| Data point         | Processing | Description                 | Data type        |
| ------------------ | ---------- | --------------------------- | ---------------- |
| `courses`          |            | Attended courses            | Array of objects |
| `organizer`        | Cleaned    | Course organizer            | String           |
| `title`            | Cleaned    | Course title                | String           |
| `order_in_profile` | Raw        | Record order in the section | Integer          |

{% code title="Courses" %}

```json
 "courses": [
        {
            "organizer": "Example Academy",
            "title": "Microsoft Certified Excel Expert",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point  | Cleaning action                                                                                                      |
| ----------- | -------------------------------------------------------------------------------------------------------------------- |
| `organizer` | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |
| `title`     | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`. |

</details>

***

## Awards

| Data point         | Processing | Description          | Data type        |
| ------------------ | ---------- | -------------------- | ---------------- |
| `awards`           |            | Held awards          | Array of objects |
| `title`            | Cleaned    | Award                | String           |
| `issuer`           | Cleaned    | Award issuer         | String           |
| `description`      | Cleaned    | Award description    | String           |
| `date`             | Cleaned    | Issue date           | String           |
| `order_in_profile` | Raw        | Section record order | Integer          |
| `date_year`        | Cleaned    | Issue year           | Integer          |
| `date_month`       | Cleaned    | Issue month          | Integer          |

{% code title="Awards" %}

```json
"awards": [
        {
            "title": "Certified in Example Management",
            "issuer": "Example Association",
            "description": "Certification in Example Management",
            "date": "2011-08-01",
            "order_in_profile": 4,
            "date_year": 2011,
            "date_month": 8
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point   | Cleaning action                                                                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`      | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Values are capitalized.</li></ul> |
| `issuer`     | Values *\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]* are replaced with value `None`.                                                                     |
| `date`       | Value is converted to the *yyyy-mm-dd* forma&#x74;*.*                                                                                                                                    |
| `date_year`  | Year value from `date` is converted to an integer.                                                                                                                                       |
| `date_month` | Month value from `date` is converted to an integer.                                                                                                                                      |

</details>

***

## Activity

| Data point         | Processing | Description                                    | Data type        |
| ------------------ | ---------- | ---------------------------------------------- | ---------------- |
| `activity`         |            | Interaction with posts on Professional network | Array of objects |
| `activity_url`     | Raw        | Post URL                                       | String           |
| `title`            | Cleaned    | Post title                                     | String           |
| `action`           | Cleaned    | Interaction type                               | String           |
| `order_in_profile` | Raw        | Section record order                           | Integer          |

{% code title="Activity" %}

```json
"activity": [
        {
            "activity_url": "https://www.professional_network.com/posts/example-company-post1",
            "title": "Example Company would like to introduce our \"Team Spotlight”, John Doe @Example Company #example #company",
            "action": "Liked by",
            "order_in_profile": 1
        }
    ],
```

{% endcode %}

<details>

<summary>Cleaning actions</summary>

| Data point                    | Cleaning action                                                                                                                                                                                                                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <p><code>title</code><br></p> | <ul><li>Values <em>\["None"; "Unknown"; "NaN"; "nan"; "na"; "null"; "Null"; "NULL"; "-"; "--"]</em> are replaced with value <code>None</code>;</li><li>Text styling tags removed;</li><li>Multiple spaces are replaced with single ones.</li></ul> |

</details>

***

## Organizations

| Data point         | Description                                                | Data type        |
| ------------------ | ---------------------------------------------------------- | ---------------- |
| `organizations`    | Memberships in organizations                               | Array of structs |
| `organization`     | Organization title                                         | String           |
| `position`         | Position in the organization                               | String           |
| `description`      | Description of the activity/experience in the organization | String           |
| `date_from`        | Membership start date                                      | String           |
| `date_from_year`   | Membership start year                                      | Integer          |
| `date_from_month`  | Membership start month                                     | Integer          |
| `date_to`          | Membership end date                                        | String           |
| `date_to_year`     | Membership end year                                        | Integer          |
| `date_to_month`    | Membership end month                                       | Integer          |
| `order_in_profile` | The exact position of the organization in the profile      | Integer          |

{% code title="Organizations" %}

```json
  "organizations": [
    {
      "organization": "Example Organization",
      "position": "Lead Software Engineer",
      "description": "Led a team of developers providing great services.",
      "date_from": "2019-06",
      "date_from_year": 2019,
      "date_from_month": 6,
      "date_to": "2023-09",
      "date_to_year": 2023,
      "date_to_month": 9,
      "order_in_profile": 1
    }
  ],
```

{% endcode %}

***

## Patents

| Data point                     | Description                                     | Data type        |
| ------------------------------ | ----------------------------------------------- | ---------------- |
| `patents`                      | Authored patents                                | Array of structs |
| `title`                        | Patent title                                    | String           |
| `status`                       | Patent status                                   | String           |
| `inventors`                    | Inventors of the patent                         | Array of structs |
| `full_name`                    | Full name of the inventor                       | String           |
| `profile_url`                  | Profile URL                                     | String           |
| `order_in_profile`             | Order in profile                                | Integer          |
| `date`                         | Patent filing date                              | String           |
| `date_year`                    | Filling year                                    | Integer          |
| `date_month`                   | Filling month                                   | Integer          |
| `date_day`                     | Filling day                                     | Integer          |
| `patent_url`                   | Patent URL                                      | String           |
| `description`                  | Patent description                              | String           |
| `patent_or_application_number` | Patent or application number                    | String           |
| `order_in_profile`             | The exact position of the patent in the profile | Integer          |

{% code title="Patents" %}

```json
  "patents": [
    {
      "title": "Data Synchronization System",
      "status": "Granted",
      "inventors": [
        {
          "full_name": "John Doe",
          "profile_url": "https://www.professional-network.com/profile/johndoe",
          "order_in_profile": 1
        },
        {
          "full_name": "Jane Smith",
          "profile_url": "https://www.professional-network.com/profile/janesmith",
          "order_in_profile": 2
        }
      ],
      "date": "2022-01-01",
      "date_year": 2022,
      "date_month": 1,
      "date_day": 1,
      "patent_url": "https://wwww.patents.example.com/US1234567",
      "description": "A method for efficient synchronization of distributed systems in real-time environments.",
      "patent_or_application_number": "US1234567B2",
      "order_in_profile": 1
    }
```

{% endcode %}

***

## Publications

| Data point         | Description                                          | Data type        |
| ------------------ | ---------------------------------------------------- | ---------------- |
| `publications`     | Memberships in organizations                         | Array of structs |
| `title`            | Publication title                                    | String           |
| `publisher`        | Publisher name                                       | String           |
| `date`             | Publication release date                             | String           |
| `date_year`        | Release year                                         | Integer          |
| `date_month`       | Release month                                        | Integer          |
| `date_day`         | Release day                                          | Integer          |
| `description`      | Publication description                              | String           |
| `authors`          | Authors of the publication                           | Array of structs |
| `full_name`        | Full name of the author                              | String           |
| `profile_url`      | Profile URL                                          | String           |
| `order_in_profile` | Order in the profile                                 | Integer          |
| `publication_url`  | Publication website URL                              | String           |
| `order_in_profile` | The exact position of the publication in the profile | Integer          |

{% code title="Publications" %}

```json
   "publications": [
    {
      "title": "Microservices Architecture in Cloud Environments",
      "publisher": "Journal of Software Systems",
      "date": "2024-08-01",
      "date_year": 2024,
      "date_month": 8,
      "date_day": 1,
      "description": "An in-depth analysis of architectural patterns and scalability challenges in cloud-native microservices.",
      "authors": [
        {
          "full_name": "John Doe",
          "profile_url": "https://www.professional-network.com/profile/johndoe",
          "order_in_profile": 1
        }
      ],
      "publication_url": "https://www.publications.example.com/microservices-architecture",
      "order_in_profile": 1
    }
  ]
}
```

{% endcode %}


