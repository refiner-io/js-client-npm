export type RefinerWriteOperation = 'append' | 'replace';

export type RefinerColorScheme = 'auto' | 'light' | 'dark';

export type RefinerStorageMethod =
  | 'localStorageFallbackCookies'
  | 'localStorage'
  | 'sessionStorage';

export type RefinerAccountTraits = {
  id: string;
  name?: string;
  [trait: string]: unknown;
};

export type RefinerUserTraits = {
  id?: string;
  email?: string;
  name?: string;
  account?: RefinerAccountTraits;
  [trait: string]: unknown;
};

export type RefinerIdentifyOptions = {
  locale?: string;
  country?: string;
  signature?: string;
  write_operation?: RefinerWriteOperation;
};

export type RefinerResponseData = Record<string, unknown>;

export type RefinerBeforeShowCallback = (
  formId: string,
  formConfig: unknown,
  next: () => void,
) => boolean | void;

export type RefinerFormCallback = (formId: string) => void;

export type RefinerCompleteCallback = (
  formId: string,
  responseData: unknown,
) => void;

export type RefinerNavigationCallback = (
  formId: string,
  formElement: unknown,
  progress: unknown,
) => void;

export type RefinerRequestResponseCallback = (
  httpCode: number,
  functionName: string,
  responseData: unknown,
) => void;

export type RefinerErrorCallback = (...args: unknown[]) => void;

/**
 * Browser queue function installed by `refiner-js`.
 * Every call returns the shared promise for loading https://js.refiner.io/v001/client.js.
 */
export interface RefinerClient {
  (method: 'setProject', environmentId: string): Promise<void>;
  (method: 'identifyUser', traits: RefinerUserTraits, options?: RefinerIdentifyOptions): Promise<void>;
  (method: 'setUser', traits: RefinerUserTraits, options?: RefinerIdentifyOptions): Promise<void>;
  (method: 'addToUser', traits: RefinerUserTraits): Promise<void>;
  (method: 'setAnonymousId', anonymousId: string): Promise<void>;
  (method: 'setLocale', locale: string): Promise<void>;
  (method: 'setCountry', country: string): Promise<void>;
  (method: 'setWriteOperation', operation: RefinerWriteOperation): Promise<void>;
  (method: 'trackEvent', eventName: string): Promise<void>;
  (method: 'startSession'): Promise<void>;
  (method: 'resetUser'): Promise<void>;
  (method: 'showForm', surveyId: string, force?: boolean): Promise<void>;
  (method: 'dismissForm'): Promise<void>;
  (method: 'closeForm'): Promise<void>;
  (method: 'addToResponse', data: RefinerResponseData | null): Promise<void>;
  (method: 'tagResponse', tags: string[] | null): Promise<void>;
  (method: 'requireUserConsent'): Promise<void>;
  (method: 'confirmUserConsent'): Promise<void>;
  (method: 'revokeUserConsent'): Promise<void>;
  (method: 'setClientStorageMethod', storageMethod: RefinerStorageMethod): Promise<void>;
  (method: 'enableDebugMode'): Promise<void>;
  (method: 'disableDebugMode'): Promise<void>;
  (method: 'setColorScheme', colorScheme: RefinerColorScheme): Promise<void>;
  (method: 'disableClient'): Promise<void>;
  (method: 'enableClient'): Promise<void>;
  (method: 'onBeforeShow', callback: RefinerBeforeShowCallback): Promise<void>;
  (method: 'onShow', callback: RefinerFormCallback): Promise<void>;
  (method: 'onClose', callback: RefinerFormCallback): Promise<void>;
  (method: 'onComplete', callback: RefinerCompleteCallback): Promise<void>;
  (method: 'onDismiss', callback: RefinerFormCallback): Promise<void>;
  (method: 'onNavigation', callback: RefinerNavigationCallback): Promise<void>;
  (method: 'onError', callback: RefinerErrorCallback): Promise<void>;
  (method: 'onRequestResponse', callback: RefinerRequestResponseCallback): Promise<void>;
  (method: string, ...args: unknown[]): Promise<void>;
}

declare global {
  interface Window {
    _refinerQueue: IArguments[];
    _refiner: RefinerClient;
  }
}

declare const _refiner: RefinerClient;

export = _refiner;
