import { FRAGMENT_SHADER, VERTEX_SHADER } from "../../config/shaders/gradient";

export function createGradientProgram(
  gl: WebGLRenderingContext,
): WebGLProgram | null {
  const program = gl.createProgram();

  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);

    if (shader === null) {
      return null;
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }

  gl.linkProgram(program);

  return gl.getProgramParameter(program, gl.LINK_STATUS) === true
    ? program
    : null;
}
