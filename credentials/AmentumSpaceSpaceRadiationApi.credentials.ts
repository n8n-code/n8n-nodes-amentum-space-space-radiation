import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AmentumSpaceSpaceRadiationApi implements ICredentialType {
        name = 'N8nDevAmentumSpaceSpaceRadiationApi';

        displayName = 'Amentum Space Space Radiation API';

        icon: Icon = { light: 'file:../nodes/AmentumSpaceSpaceRadiation/amentum-space-space-radiation.svg', dark: 'file:../nodes/AmentumSpaceSpaceRadiation/amentum-space-space-radiation.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Amentum Space Space Radiation API server',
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
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
