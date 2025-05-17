export class HttpException extends Error {
  constructor(
    public message: string
  ) {
    super(message);
  }
}

//TODO => change above class like this structure
//   export interface Error {
//     message?: string | object | boolean
//     status?: number
// }
