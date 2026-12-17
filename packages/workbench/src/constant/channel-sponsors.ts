export type ChannelSponsor = {
    id: string;
    name: string;
    description: string;
    baseUrl: string;
    website: string;
    logo: string;
};

// Aicentos 双协议预置：Claude 格式 baseUrl 不带 /v1，OpenAI 格式带 /v1。
// 模型列表与调用脚本都会自动补齐 /v1（buildModelApiUrl），两种填法拉模型与调用均可通。
export const channelSponsors: ChannelSponsor[] = [
    { id: "aicentos-claude", name: "Aicentos · Claude 格式", description: "Claude / Anthropic 格式，填 Key 即可拉取模型", baseUrl: "https://aicentos.com", website: "https://aicentos.com", logo: "/logo.svg" },
    { id: "aicentos-openai", name: "Aicentos · OpenAI 格式", description: "OpenAI 格式，填 Key 即可拉取模型", baseUrl: "https://aicentos.com/v1", website: "https://aicentos.com", logo: "/logo.svg" },
];
