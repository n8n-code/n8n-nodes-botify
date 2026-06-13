import type { INodeProperties } from 'n8n-workflow';

export const userDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					]
				}
			},
			"options": [
				{
					"name": "Get User Projects",
					"value": "Get User Projects",
					"action": "List all active projects for the user",
					"description": "List all active projects for the user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/projects/{{$parameter[\"username\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /projects/{username}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"User"
					],
					"operation": [
						"Get User Projects"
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
						"User"
					],
					"operation": [
						"Get User Projects"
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
						"User"
					],
					"operation": [
						"Get User Projects"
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
						"User"
					],
					"operation": [
						"Get User Projects"
					]
				}
			}
		},
];
