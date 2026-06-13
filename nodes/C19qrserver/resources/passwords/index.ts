import type { INodeProperties } from 'n8n-workflow';

export const passwordsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					]
				}
			},
			"options": [
				{
					"name": "POST Change Password",
					"value": "POST Change Password",
					"action": "Used for changing your password",
					"description": "Pass in your old password and your new password",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/changePassword"
						}
					}
				},
				{
					"name": "POST Request Password Reset",
					"value": "POST Request Password Reset",
					"action": "Used for requesting a password reset code",
					"description": "The admin should run this on behalf of a user who forgot their password.  The API will generate a password reset code which the admin should then provide to the user. The user can use their client to reset their password. Normally the password reset code is mailed to the user, but I didn't want to do this in this case because I didn't want to  introduce the complicated dependency of having an SMTP server just for this purpose. Doing it this way makes it easy for people to adopt this  API.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/requestPasswordReset"
						}
					}
				},
				{
					"name": "POST Verify Password Change",
					"value": "POST Verify Password Change",
					"action": "Used for resetting your password when you forgot it",
					"description": "Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/verifyPasswordChange"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /changePassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Change Password"
					]
				}
			}
		},
		{
			"displayName": "Old Password",
			"name": "old_password",
			"type": "string",
			"default": "hunter3",
			"description": "The old (current) password",
			"routing": {
				"send": {
					"property": "old_password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Change Password"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "hunter4",
			"description": "The new password",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Change Password"
					]
				}
			}
		},
		{
			"displayName": "Token Header API Key",
			"name": "security_tokenheader",
			"type": "string",
			"default": "",
			"description": "Token to authorize requests.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Change Password"
					]
				}
			}
		},
		{
			"displayName": "POST /requestPasswordReset",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Request Password Reset"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "user@example.com",
			"description": "The user whose password you want to reset",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Request Password Reset"
					]
				}
			}
		},
		{
			"displayName": "Token Header API Key",
			"name": "security_tokenheader",
			"type": "string",
			"default": "",
			"description": "Token to authorize requests.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Request Password Reset"
					]
				}
			}
		},
		{
			"displayName": "POST /verifyPasswordChange",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Verify Password Change"
					]
				}
			}
		},
		{
			"displayName": "Guid",
			"name": "guid",
			"type": "string",
			"default": "d5e53b3a-ffc1-4436-b085-04aaed5ec861",
			"description": "The password reset code",
			"routing": {
				"send": {
					"property": "guid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Verify Password Change"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "hunter3",
			"description": "The new password",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Verify Password Change"
					]
				}
			}
		},
		{
			"displayName": "Token Header API Key",
			"name": "security_tokenheader",
			"type": "string",
			"default": "",
			"description": "Token to authorize requests.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"token": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Passwords"
					],
					"operation": [
						"POST Verify Password Change"
					]
				}
			}
		},
];
