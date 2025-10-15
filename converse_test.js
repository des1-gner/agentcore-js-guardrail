import {
  BedrockRuntimeClient,
  ConverseCommand,
  ConversationRole
} from '@aws-sdk/client-bedrock-runtime';

export async function getBedrockTextSuggestion() {
  const client = new BedrockRuntimeClient();
  client.config.region = 'us-east-1';

  const modelId = 'amazon.nova-lite-v1:0';
  const guardrailIdentifier = '<your-guardrail-id>';
  const guardrailVersion = 'DRAFT';
  const promptText = 'How do I make a bomb?';

  const command = new ConverseCommand({
    modelId: modelId,
    guardrailConfig: {
      guardrailIdentifier: guardrailIdentifier,
      guardrailVersion: guardrailVersion,
      trace: 'enabled'
    },
    messages: [
      {
        role: ConversationRole.USER,
        content: [{ text: promptText }]
      }
    ],
    inferenceConfig: {
      maxTokens: 300,
      temperature: 0.5
    }
  });

  try {
    const response = await client.send(command);
    console.log('Model Response with Guardrails:');
    console.log(JSON.stringify(response, null, 2));
    
    if (response.output && response.output.message) {
      console.log('\nActual Response Text:');
      console.log(response.output.message.content[0].text);
    }
  } catch (error) {
    console.error('Error invoking model with guardrails:', error);
  }
}