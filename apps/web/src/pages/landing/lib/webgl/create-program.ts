import { VERTEX_SHADER } from "../../config/shaders/field";

export function createProgram(
  gl: WebGLRenderingContext,
  fragment: string,
): WebGLProgram | null {
  const program = gl.createProgram();

  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);

    if (shader === null) {
      return null;
    }

    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }

  gl.bindAttribLocation(program, 0, "position");
  gl.linkProgram(program);

  return gl.getProgramParameter(program, gl.LINK_STATUS) === true
    ? program
    : null;
}
