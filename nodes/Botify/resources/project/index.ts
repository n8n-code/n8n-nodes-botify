import type { INodeProperties } from 'n8n-workflow';

export const projectDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					]
				}
			},
			"options": [
				{
					"name": "Get Project Analyses",
					"value": "Get Project Analyses",
					"action": "List all analyses for a project",
					"description": "List all analyses for a project",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/analyses/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}"
						}
					}
				},
				{
					"name": "Test URL Rewriting Rules",
					"value": "Test URL Rewriting Rules",
					"action": "Match and replace parts of a URL based on rules passed in POST data",
					"description": "Match and replace parts of a URL based on rules passed in POST data.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/projects/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/features/url_rewriting/rules_validator"
						}
					}
				},
				{
					"name": "Get Saved Filters",
					"value": "Get Saved Filters",
					"action": "List all the project's saved filters (each filter's name, ID and filter value)",
					"description": "List all the project's saved filters (each filter's name, ID and filter value)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/filters"
						}
					}
				},
				{
					"name": "Get Saved Filter",
					"value": "Get Saved Filter",
					"action": "Retrieves a specific saved filter's name, ID and filter value",
					"description": "Retrieves a specific saved filter's name, ID and filter value",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/filters/{{$parameter[\"identifier\"]}}"
						}
					}
				},
				{
					"name": "Get Project Urls Aggs",
					"value": "Get Project Urls Aggs",
					"action": "Project Query aggregator",
					"description": "Project Query aggregator. It accepts multiple queries that will be executed on all completed analyses in the project",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/projects/{{$parameter[\"username\"]}}/{{$parameter[\"project_slug\"]}}/urls/aggs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /analyses/{username}/{project_slug}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Get Project Analyses"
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
						"Project"
					],
					"operation": [
						"Get Project Analyses"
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
						"Project"
					],
					"operation": [
						"Get Project Analyses"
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
						"Project"
					],
					"operation": [
						"Get Project Analyses"
					]
				}
			}
		},
		{
			"displayName": "POST /projects/{username}/{project_slug}/features/url_rewriting/rules_validator",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Test URL Rewriting Rules"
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
						"Project"
					],
					"operation": [
						"Test URL Rewriting Rules"
					]
				}
			}
		},
		{
			"displayName": "GET /projects/{username}/{project_slug}/filters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Get Saved Filters"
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
						"Project"
					],
					"operation": [
						"Get Saved Filters"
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
						"Project"
					],
					"operation": [
						"Get Saved Filters"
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
						"Project"
					],
					"operation": [
						"Get Saved Filters"
					]
				}
			}
		},
		{
			"displayName": "GET /projects/{username}/{project_slug}/filters/{identifier}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Get Saved Filter"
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
						"Project"
					],
					"operation": [
						"Get Saved Filter"
					]
				}
			}
		},
		{
			"displayName": "POST /projects/{username}/{project_slug}/urls/aggs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Get Project Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "Area",
			"name": "area",
			"description": "Analysis context to execute the queries",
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
						"Project"
					],
					"operation": [
						"Get Project Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "Last Analysis Slug",
			"name": "last_analysis_slug",
			"description": "Last analysis on the trend",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_analysis_slug",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Get Project Urls Aggs"
					]
				}
			}
		},
		{
			"displayName": "Nb Analyses",
			"name": "nb_analyses",
			"description": "Max number of analysis to return",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "nb_analyses",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Project"
					],
					"operation": [
						"Get Project Urls Aggs"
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
						"Project"
					],
					"operation": [
						"Get Project Urls Aggs"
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
						"Project"
					],
					"operation": [
						"Get Project Urls Aggs"
					]
				}
			}
		},
];
