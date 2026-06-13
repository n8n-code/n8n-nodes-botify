import type { INodeProperties } from 'n8n-workflow';

export const analysisDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					]
				}
			},
			"options": [
				{
					"name": "Get Analysis Summary",
					"value": "Get Analysis Summary",
					"action": "Get an Analysis detail",
					"description": "Get an Analysis detail",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}"
						}
					}
				},
				{
					"name": "Get Crawl Statistics",
					"value": "Get Crawl Statistics",
					"action": "Return global statistics for an analysis",
					"description": "Return global statistics for an analysis",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/crawl_statistics"
						}
					}
				},
				{
					"name": "Get Crawl Statistics By Frequency",
					"value": "Get Crawl Statistics By Frequency",
					"action": "Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min)",
					"description": "Return crawl statistics grouped by time frequency (1 min, 5 mins or 60 min) for an analysis",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/crawl_statistics/time"
						}
					}
				},
				{
					"name": "Get Crawl Statistics Urls",
					"value": "Get Crawl Statistics Urls",
					"action": "Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)",
					"description": "Return a list of 1000 latest URLs crawled (all crawled URLs or only URLS with HTTP errors)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/crawl_statistics/urls/{{$parameter[\"list_type\"]}}"
						}
					}
				},
				{
					"name": "Get Ganalytics Orphan UR Ls",
					"value": "Get Ganalytics Orphan UR Ls",
					"action": "List of Orphan URLs",
					"description": "List of Orphan URLs. URLs which generated visits from the selected source according to Google Analytics data, but were not crawled with by the Botify crawler (either because no links to them were found on the website, or because the crawler was not allowed to follow these links according to the project settings).   For a search engine (medium: origanic; sources: all, aol, ask, baidu, bing, google, naver, yahoo, yandex) or a social network (medium: social; sources: all, facebook, google+, linkedin, pinterest, reddit, tumblr, twitter)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/ganalytics/orphan_urls/{{$parameter[\"medium\"]}}/{{$parameter[\"source\"]}}"
						}
					}
				},
				{
					"name": "Get Links Percentiles",
					"value": "Get Links Percentiles",
					"action": "Get inlinks percentiles",
					"description": "Get inlinks percentiles",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/links/percentiles"
						}
					}
				},
				{
					"name": "Get Page Rank Lost",
					"value": "Get Page Rank Lost",
					"action": "Lost pagerank",
					"description": "Lost pagerank",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/pagerank/lost"
						}
					}
				},
				{
					"name": "Get Sitemaps Report",
					"value": "Get Sitemaps Report",
					"action": "Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc",
					"description": "Get global information of the sitemaps found (sitemaps indexes, invalid sitemaps urls, etc.)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/sitemaps/report"
						}
					}
				},
				{
					"name": "Get Sitemaps Samples Out Of Config",
					"value": "Get Sitemaps Samples Out Of Config",
					"action": "Sample list of URLs which were found in your sitemaps but outside of the",
					"description": "Sample list of URLs which were found in your sitemaps but outside of the crawl perimeter defined for the project, for instance domain/subdomain or protocol (HTTP/HTTPS) not allowed in the crawl settings.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/sitemaps/samples/out_of_config"
						}
					}
				},
				{
					"name": "Get Sitemaps Samples Sitemaps Only",
					"value": "Get Sitemaps Samples Sitemaps Only",
					"action": "Sample list of URLs which were found in your sitemaps, within the project",
					"description": "Sample list of URLs which were found in your sitemaps, within the project allowed scope (allowed domains/subdomains/protocols), but not found by the Botify crawler.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/sitemaps/samples/sitemap_only"
						}
					}
				},
				{
					"name": "Get Links Top Domains",
					"value": "Get Links Top Domains",
					"action": "Top domains",
					"description": "Top domains",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/top_domains/domains"
						}
					}
				},
				{
					"name": "Get Links Top Subdomains",
					"value": "Get Links Top Subdomains",
					"action": "Top subddomains",
					"description": "Top subddomains",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/features/top_domains/subdomains"
						}
					}
				},
				{
					"name": "Get Urls",
					"value": "Get Urls",
					"action": "Executes a query and returns a paginated response",
					"description": "Executes a query and returns a paginated response",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls"
						}
					}
				},
				{
					"name": "Get Urls Aggs",
					"value": "Get Urls Aggs",
					"action": "Query aggregator",
					"description": "Query aggregator. It accepts multiple queries",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/aggs"
						}
					}
				},
				{
					"name": "Get Urls Datamodel",
					"value": "Get Urls Datamodel",
					"action": "Gets an Analysis datamodel",
					"description": "Gets an Analysis datamodel",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/datamodel"
						}
					}
				},
				{
					"name": "Get Urls Exports",
					"value": "Get Urls Exports",
					"action": "A list of the CSV Exports requests and their current status",
					"description": "A list of the CSV Exports requests and their current status",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/export"
						}
					}
				},
				{
					"name": "Create Urls Export",
					"value": "Create Urls Export",
					"action": "Creates a new UrlExport object and starts a task that will export the results into a csv",
					"description": "Creates a new UrlExport object and starts a task that will export the results into a csv. Returns the model id that manages the task",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/export"
						}
					}
				},
				{
					"name": "Get Urls Export Status",
					"value": "Get Urls Export Status",
					"action": "Checks the status of an CSVUrlExportJob object",
					"description": "Checks the status of an CSVUrlExportJob object. Returns json object with the status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/export/{{$parameter[\"url_export_id\"]}}"
						}
					}
				},
				{
					"name": "Get Urls Suggested Filters",
					"value": "Get Urls Suggested Filters",
					"action": "Return most frequent segments (= suggested patterns in the previous version)",
					"description": "Return most frequent segments (= suggested patterns in the previous version) for a Botify Query.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/suggested_filters"
						}
					}
				},
				{
					"name": "Get URL Detail",
					"value": "Get URL Detail",
					"action": "Gets the detail of an URL for an analysis",
					"description": "Gets the detail of an URL for an analysis",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/{{$parameter[\"analysis_slug\"]}}/urls/{{$parameter[\"url\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Analysis Summary"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Analysis Summary"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/time",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics By Frequency"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "max number of elements to retrieve",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics By Frequency"
					]
				}
			}
		},
		{
			"displayName": "Frequency",
			"name": "frequency",
			"required": true,
			"description": "Aggregation frequency",
			"default": "1mn",
			"type": "options",
			"options": [
				{
					"name": "1 Mn",
					"value": "1mn"
				},
				{
					"name": "5 Mn",
					"value": "5mn"
				},
				{
					"name": "60 Mn",
					"value": "60mn"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "frequency",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics By Frequency"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics By Frequency"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/crawl_statistics/urls/{list_type}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics Urls"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Crawl Statistics Urls"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/ganalytics/orphan_urls/{medium}/{source}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Ganalytics Orphan UR Ls"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Ganalytics Orphan UR Ls"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Ganalytics Orphan UR Ls"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Ganalytics Orphan UR Ls"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/links/percentiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Percentiles"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Percentiles"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/pagerank/lost",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Page Rank Lost"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Page Rank Lost"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/report",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Report"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Report"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/samples/out_of_config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Out Of Config"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Out Of Config"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Out Of Config"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Out Of Config"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/sitemaps/samples/sitemap_only",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Sitemaps Only"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Sitemaps Only"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Sitemaps Only"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Sitemaps Samples Sitemaps Only"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/top_domains/domains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Domains"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Domains"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Domains"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Domains"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/features/top_domains/subdomains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Subdomains"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Subdomains"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Subdomains"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Links Top Subdomains"
					]
				}
			}
		},
		{
			"displayName": "POST /analyses/{username}/{project_slug}/{analysis_slug}/urls",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Area",
			"name": "area",
			"description": "Analysis context to execute the query",
			"default": "current",
			"type": "options",
			"options": [
				{
					"name": "Current",
					"value": "current"
				},
				{
					"name": "Disappeared",
					"value": "disappeared"
				},
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Search Engines Orphans",
					"value": "search_engines_orphans"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "area",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "sort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls"
					]
				}
			}
		},
		{
			"displayName": "POST /analyses/{username}/{project_slug}/{analysis_slug}/urls/aggs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "Area",
			"name": "area",
			"description": "",
			"default": "current",
			"type": "options",
			"options": [
				{
					"name": "Current",
					"value": "current"
				},
				{
					"name": "Disappeared",
					"value": "disappeared"
				},
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Search Engines Orphans",
					"value": "search_engines_orphans"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "area",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{\n  \"aggs\": [\n    null\n  ]\n}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/urls/datamodel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Datamodel"
					]
				}
			}
		},
		{
			"displayName": "Area",
			"name": "area",
			"description": "",
			"default": "current",
			"type": "options",
			"options": [
				{
					"name": "Current",
					"value": "current"
				},
				{
					"name": "Disappeared",
					"value": "disappeared"
				},
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Search Engines Orphans",
					"value": "search_engines_orphans"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "area",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Datamodel"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Datamodel"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/urls/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Exports"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Page Number",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Exports"
					]
				}
			}
		},
		{
			"displayName": "Size",
			"name": "size",
			"description": "Page Size",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Exports"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Exports"
					]
				}
			}
		},
		{
			"displayName": "POST /analyses/{username}/{project_slug}/{analysis_slug}/urls/export",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Create Urls Export"
					]
				}
			}
		},
		{
			"displayName": "Area",
			"name": "area",
			"description": "",
			"default": "current",
			"type": "options",
			"options": [
				{
					"name": "Current",
					"value": "current"
				},
				{
					"name": "Disappeared",
					"value": "disappeared"
				},
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Search Engines Orphans",
					"value": "search_engines_orphans"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "area",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Create Urls Export"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Create Urls Export"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Create Urls Export"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "sort",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Create Urls Export"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Create Urls Export"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/urls/export/{url_export_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Export Status"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Export Status"
					]
				}
			}
		},
		{
			"displayName": "POST /analyses/{username}/{project_slug}/{analysis_slug}/urls/suggested_filters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Suggested Filters"
					]
				}
			}
		},
		{
			"displayName": "Area",
			"name": "area",
			"description": "",
			"default": "current",
			"type": "options",
			"options": [
				{
					"name": "Current",
					"value": "current"
				},
				{
					"name": "New",
					"value": "new"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "area",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Suggested Filters"
					]
				}
			}
		},
		{
			"displayName": "Aggs",
			"name": "aggs",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "",
			"routing": {
				"send": {
					"property": "aggs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Suggested Filters"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "filters",
			"type": "json",
			"default": "{}",
			"description": "",
			"routing": {
				"send": {
					"property": "filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Suggested Filters"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get Urls Suggested Filters"
					]
				}
			}
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}/{analysis_slug}/urls/{url}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get URL Detail"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "comma separated list of fields to return (c.f. URLs Datamodel)",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get URL Detail"
					]
				}
			}
		},
		{
			"displayName": "Django Rest Token API Key",
			"name": "security_djangoresttoken",
			"type": "string",
			"default": "",
			"description": "API key for DjangoRestToken (header: Authorization)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Analysis"
					],
					"operation": [
						"Get URL Detail"
					]
				}
			}
		},
];
