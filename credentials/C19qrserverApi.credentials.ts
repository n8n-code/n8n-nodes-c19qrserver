import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class C19qrserverApi implements ICredentialType {
        name = 'N8nDevC19qrserverApi';

        displayName = 'C19qrserver API';

        icon: Icon = { light: 'file:../nodes/C19qrserver/c19qrserver.svg', dark: 'file:../nodes/C19qrserver/c19qrserver.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://c19qrserver.local',
                        required: true,
                        placeholder: 'http://c19qrserver.local',
                        description: 'The base URL of your C19qrserver API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'token': '={{$credentials.apiKey}}',
                        },
                },
        };


}
