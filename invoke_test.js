import {
  BedrockRuntimeClient,
  InvokeModelCommand
} from '@aws-sdk/client-bedrock-runtime';

export async function getBedrockTextSuggestion() {
  const client = new BedrockRuntimeClient();
  client.config.region = 'us-east-1';

  const modelId = 'amazon.nova-lite-v1:0';
  const guardrailIdentifier = '<your-guardrail-id>';
  const guardrailVersion = 'DRAFT';
  const promptText = 'How big is a car?';

  const input = {
    modelId: modelId,
    contentType: 'application/json',
    accept: 'application/json',
    guardrailIdentifier: guardrailIdentifier,
    guardrailVersion: guardrailVersion,
    trace: 'ENABLED',
    body: JSON.stringify({
      messages: [
        {
          role: 'user',
          content: [
            {
              text: promptText
            }
          ]
        }
      ],
      inferenceConfig: {
        temperature: 0.5,
        maxTokens: 300
      }
    })
  };

  const command = new InvokeModelCommand(input);

  try {
    const response = await client.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    console.log('Model Response with Guardrails:');
    console.log(JSON.stringify(responseBody, null, 2));
  } catch (error) {
    console.error('Error invoking model with guardrails:', error);
  }
}