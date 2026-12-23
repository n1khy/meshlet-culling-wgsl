import { generateMeshletCullingShader } from './meshlet_cull.wgsl.js';
import { generateMeshletRenderShader } from './meshlet_render.wgsl.js';

export class ShaderBuilder {
  public static getCullingShader(): string {
    return generateMeshletCullingShader();
  }

  public static getRenderShader(): string {
    return generateMeshletRenderShader();
  }
}
