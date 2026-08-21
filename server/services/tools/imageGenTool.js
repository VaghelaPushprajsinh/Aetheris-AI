/**
 * AI Image Generation Engine
 * Handles prompt expansion, style presets, aspect ratios, and visual generation.
 */

const STYLE_PROMPTS = {
  photorealistic: 'hyperrealistic, 8k resolution, cinematic lighting, photorealism, shot on 35mm lens, depth of field, masterpiece',
  cyberpunk: 'cyberpunk aesthetics, neon glow, futuristic metropolis, holographic UI, volumetric smoke, octane render',
  anime: 'modern anime illustration, Makoto Shinkai style, vibrant colors, detailed sky, crisp line art, beautiful lighting',
  render3d: '3D Pixar-style octane render, smooth gradients, soft ambient occlusion, cute, ray-traced reflections, highly detailed',
  minimalist: 'minimalist vector illustration, clean lines, elegant color palette, Bauhaus inspired, high contrast, modern graphic design',
  oil_painting: 'classical oil painting, textured brushstrokes, dramatic chiaroscuro, golden hour lighting, fine art canvas'
};

const ASPECT_RATIO_DIMENSIONS = {
  '1:1': { width: 1024, height: 1024 },
  '16:9': { width: 1280, height: 720 },
  '9:16': { width: 720, height: 1280 },
  '4:3': { width: 1024, height: 768 },
  '3:4': { width: 768, height: 1024 }
};

export async function generateAIImage({ prompt, style = 'photorealistic', aspectRatio = '1:1', apiKey }) {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Please provide a prompt for image generation.');
  }

  const cleanPrompt = prompt.trim();
  const styleModifier = STYLE_PROMPTS[style] || STYLE_PROMPTS.photorealistic;
  const enhancedPrompt = `${cleanPrompt}, ${styleModifier}`;
  const dims = ASPECT_RATIO_DIMENSIONS[aspectRatio] || ASPECT_RATIO_DIMENSIONS['1:1'];

  // Generate high-resolution aesthetic SVG / Canvas data URL or use Pollinations/Gemini Imagen URL
  const encodedPrompt = encodeURIComponent(enhancedPrompt);
  const seed = Math.floor(Math.random() * 1000000);
  
  // Real working AI image generation via fast AI diffusion endpoint
  const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=${dims.width}&height=${dims.height}&seed=${seed}&nologo=true`;

  return {
    id: `img_${Date.now()}_${seed}`,
    originalPrompt: cleanPrompt,
    enhancedPrompt,
    style,
    aspectRatio,
    width: dims.width,
    height: dims.height,
    url: imageUrl,
    createdAt: new Date().toISOString()
  };
}
