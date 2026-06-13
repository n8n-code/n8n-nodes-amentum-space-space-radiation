import type { INodeProperties } from 'n8n-workflow';

export const trappedDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					]
				}
			},
			"options": [
				{
					"name": "App API Endpoints Trapped Radiation Calculate Flux Mean",
					"value": "App API Endpoints Trapped Radiation Calculate Flux Mean",
					"action": "Calculate mean particle flux\n",
					"description": "at given coordinates and date-time.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/trapped/flux_mean"
						}
					}
				},
				{
					"name": "App API Endpoints Trapped Radiation Calculate Flux Percentile",
					"value": "App API Endpoints Trapped Radiation Calculate Flux Percentile",
					"action": "Calculate percentile particle flux\n",
					"description": "at given coordinates and date-time.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/trapped/flux_percentile"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /trapped/flux_mean",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Model",
			"name": "model",
			"required": true,
			"description": "<br>Which model to use: <br><br> - Energetic electrons (AE9) <br> - Energetic protons (AP9)  <br> - Space plasma model for electrons (SPME) <br> - for hydrogen (SPMH) <br> - for helium (SPMHE) <br> - for oxygen (SPMO) \n",
			"default": "AE9",
			"type": "options",
			"options": [
				{
					"name": "AE 9",
					"value": "AE9"
				},
				{
					"name": "AP 9",
					"value": "AP9"
				},
				{
					"name": "SPME",
					"value": "SPME"
				},
				{
					"name": "SPMH",
					"value": "SPMH"
				},
				{
					"name": "SPMHE",
					"value": "SPMHE"
				},
				{
					"name": "SPMO",
					"value": "SPMO"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "model",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Coord Sys",
			"name": "coord_sys",
			"required": true,
			"description": "<br>Coordinate system to use:  <br><br> - Geodetic/WGS84 (GDZ) <br> - Geocentric Cartesian (GEO) <br> - Geocentric Earth Inertial (GEI) <br> See \"Bhavnani, K. H., & Vancour, R. P. (1991).  Coordinate systems for space and geophysical applications\"  for coord system definitions.\n",
			"default": "GEI",
			"type": "options",
			"options": [
				{
					"name": "GDZ",
					"value": "GDZ"
				},
				{
					"name": "GEO",
					"value": "GEO"
				},
				{
					"name": "GEI",
					"value": "GEI"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "coord_sys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Coord Units",
			"name": "coord_units",
			"required": true,
			"description": "<br>Coordinate units to use: km (KM) or Earth Radii (RE)\n",
			"default": "KM",
			"type": "options",
			"options": [
				{
					"name": "KM",
					"value": "KM"
				},
				{
					"name": "RE",
					"value": "RE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "coord_units",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Coord 1",
			"name": "coord1",
			"required": true,
			"description": "<br>First coordinate value to specify position. <br><br> Ordering for GEI, GEO coords:X, Y, Z<br> Ordering for GDZ coords: Alt, Lat, Long<br>  Valid ranges for latitude: -90, 90<br>  Valid ranges for longitude: 0, 360<br> \n",
			"default": 3216.6,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "coord1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Coord 2",
			"name": "coord2",
			"required": true,
			"description": "<br>Second coordinate value.",
			"default": 35426,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "coord2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Coord 3",
			"name": "coord3",
			"required": true,
			"description": "<br>Third coordinate value.",
			"default": 603.4,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "coord3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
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
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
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
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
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
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Hour",
			"name": "hour",
			"required": true,
			"description": "<br>",
			"default": "0",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "hour",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Minute",
			"name": "minute",
			"required": true,
			"description": "<br>",
			"default": "0",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minute",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "Second",
			"name": "second",
			"required": true,
			"description": "<br>",
			"default": "0",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "second",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Mean"
					]
				}
			}
		},
		{
			"displayName": "GET /trapped/flux_percentile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Model",
			"name": "model",
			"required": true,
			"description": "<br>Which model to use: <br><br> - Energetic electrons (AE9) <br> - Energetic protons (AP9)  <br> - Space plasma model for electrons (SPME) <br> - for hydrogen (SPMH) <br> - for helium (SPMHE) <br> - for oxygen (SPMO) \n",
			"default": "AE9",
			"type": "options",
			"options": [
				{
					"name": "AE 9",
					"value": "AE9"
				},
				{
					"name": "AP 9",
					"value": "AP9"
				},
				{
					"name": "SPME",
					"value": "SPME"
				},
				{
					"name": "SPMH",
					"value": "SPMH"
				},
				{
					"name": "SPMHE",
					"value": "SPMHE"
				},
				{
					"name": "SPMO",
					"value": "SPMO"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "model",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Coord Sys",
			"name": "coord_sys",
			"required": true,
			"description": "<br>Coordinate system to use:  <br><br> - Geodetic/WGS84 (GDZ) <br> - Geocentric Cartesian (GEO) <br> - Geocentric Earth Inertial (GEI) <br> See \"Bhavnani, K. H., & Vancour, R. P. (1991).  Coordinate systems for space and geophysical applications\"  for coord system definitions.\n",
			"default": "GEI",
			"type": "options",
			"options": [
				{
					"name": "GDZ",
					"value": "GDZ"
				},
				{
					"name": "GEO",
					"value": "GEO"
				},
				{
					"name": "GEI",
					"value": "GEI"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "coord_sys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Coord Units",
			"name": "coord_units",
			"required": true,
			"description": "<br>Coordinate units to use: km (KM) or Earth Radii (RE)\n",
			"default": "KM",
			"type": "options",
			"options": [
				{
					"name": "KM",
					"value": "KM"
				},
				{
					"name": "RE",
					"value": "RE"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "coord_units",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Coord 1",
			"name": "coord1",
			"required": true,
			"description": "<br>First coordinate value to specify position. <br><br> Ordering for GEI, GEO coords:X, Y, Z<br> Ordering for GDZ coords: Alt, Lat, Long<br>  Valid ranges for latitude: -90, 90<br>  Valid ranges for longitude: 0, 360<br> \n",
			"default": 3216.6,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "coord1",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Coord 2",
			"name": "coord2",
			"required": true,
			"description": "<br>Second coordinate value.",
			"default": 35426,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "coord2",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Coord 3",
			"name": "coord3",
			"required": true,
			"description": "<br>Third coordinate value.",
			"default": 603.4,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "coord3",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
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
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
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
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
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
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Hour",
			"name": "hour",
			"required": true,
			"description": "<br>",
			"default": "0",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "hour",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Minute",
			"name": "minute",
			"required": true,
			"description": "<br>",
			"default": "0",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "minute",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Second",
			"name": "second",
			"required": true,
			"description": "<br>",
			"default": "0",
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "second",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
		{
			"displayName": "Percentile",
			"name": "percentile",
			"required": true,
			"description": "<br>Integer percentile at which to calc flux (50 is the median value).\n",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "percentile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Trapped"
					],
					"operation": [
						"App API Endpoints Trapped Radiation Calculate Flux Percentile"
					]
				}
			}
		},
];
