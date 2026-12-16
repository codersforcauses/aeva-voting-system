export type RequestLoginCodeInput = {
  email: string;
};

export type VerifyLoginCodeInput = RequestLoginCodeInput & {
  code: string;
};

export interface AuthApi {
  requestLoginCode(input: RequestLoginCodeInput): Promise<void>;
  verifyLoginCode(input: VerifyLoginCodeInput): Promise<void>;
}

const developmentAuthApi: AuthApi = {
  async requestLoginCode() {
    // Replace this adapter with the generated OpenAPI client once the
    // specification defines the endpoint and response schema. Prism can serve
    // that contract, or MSW can intercept the same client request in tests.
    await Promise.resolve();
  },
  async verifyLoginCode() {
    await Promise.resolve();
  },
};

export const authApi = developmentAuthApi;
