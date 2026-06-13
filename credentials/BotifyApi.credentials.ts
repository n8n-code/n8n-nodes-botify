import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class BotifyApi implements ICredentialType {
        name = 'N8nDevBotifyApi';

        displayName = 'Botify API';

        icon: Icon = { light: 'file:../nodes/Botify/botify.png', dark: 'file:../nodes/Botify/botify.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.botify.com/v1',
                        required: true,
                        placeholder: 'https://api.botify.com/v1',
                        description: 'The base URL of your Botify API server',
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
