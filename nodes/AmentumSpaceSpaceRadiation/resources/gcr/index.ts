import type { INodeProperties } from 'n8n-workflow';

export const gcrDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					]
				}
			},
			"options": [
				{
					"name": "App API Endpoints GCR Calculate Dlr Flux",
					"value": "App API Endpoints GCR Calculate Dlr Flux",
					"action": "Calculate particle flux \n",
					"description": "for the given energy, atomic number, and date.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/gcr/flux_dlr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /gcr/flux_dlr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					],
					"operation": [
						"App API Endpoints GCR Calculate Dlr Flux"
					]
				}
			}
		},
		{
			"displayName": "Year",
			"name": "year",
			"required": true,
			"description": "<br>",
			"default": 2017,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "year",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					],
					"operation": [
						"App API Endpoints GCR Calculate Dlr Flux"
					]
				}
			}
		},
		{
			"displayName": "Month",
			"name": "month",
			"required": true,
			"description": "<br>",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "month",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					],
					"operation": [
						"App API Endpoints GCR Calculate Dlr Flux"
					]
				}
			}
		},
		{
			"displayName": "Day",
			"name": "day",
			"required": true,
			"description": "<br>",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "day",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					],
					"operation": [
						"App API Endpoints GCR Calculate Dlr Flux"
					]
				}
			}
		},
		{
			"displayName": "Z",
			"name": "z",
			"required": true,
			"description": "<br>Particle atomic number",
			"default": 6,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "z",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					],
					"operation": [
						"App API Endpoints GCR Calculate Dlr Flux"
					]
				}
			}
		},
		{
			"displayName": "Energy",
			"name": "energy",
			"required": true,
			"description": "<br>Particle energy in MeV/n<br> Valid range: [0, 10<sup>6</sup>] MeV/n<br> \n",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "energy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Gcr"
					],
					"operation": [
						"App API Endpoints GCR Calculate Dlr Flux"
					]
				}
			}
		},
];
