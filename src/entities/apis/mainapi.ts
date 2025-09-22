// Generic base response wrapper
export interface ApiResponse<T> {
  statusCode: number;
  data: T;
  message: string;
}

// Namespace for Authentication-related types
export namespace Auth {
  export interface LoginRequest {
    username: string;
    password: string;
  }

  export interface LoginData {
    token: string;
    // refreshToken?: string; // add if API provides
  }

  // Full login API response
  export type LoginResponse = ApiResponse<LoginData>;
}

// Namespace for Dashboard
export namespace Dashboard {
 export interface BaseRequest {
    SelectedDistributorId : number;
    PeriodType : string;
  }
  export type DashboardDataResponse = ApiResponse<any>;
}
// Namespace for report
export namespace Report {
 export interface BaseRequest {
    username: string;
    password: string;
  }
  export type ReportReportResponse = ApiResponse<any>;
}

