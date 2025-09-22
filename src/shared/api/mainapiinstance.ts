import config from "../../config";
import type { ApiResponse ,Auth,Dashboard,Report } from "../../entities/apis/mainapi";

export class mainApiInstanceService {
  private baseUrl: string;
  private xapikey: string;
  
  constructor() {
    this.baseUrl = config.apiBaseUrl;
    this.xapikey = config.xapikey;
  }

  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("token");
    return {
      "Content-Type": "application/json",
      "x-api-key": this.xapikey,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getAuthHeaders(),
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem("token");
      }
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    if (response.status === 204 ||response.status === 202) {
      return {} as T;
    }
   
    return response.json() as Promise<T>;
  }

  // AUTH
  public auth = {
    login: (body: Auth.LoginRequest) =>
      this.request<Auth.LoginResponse>(config.endpoints.Authentication.login, {
        method: "POST",
        body: JSON.stringify(body),
      }),
      
      verifyPage: (pageName: string) =>
        this.request<ApiResponse<any>>(`${config.endpoints.Status.SinglePagesAccess}/${pageName}`),
  };

  // Dashboard
  public Dashboard = {
    getDashboardData: (RouteParams :Dashboard.BaseRequest) =>
      this.request<Dashboard.DashboardDataResponse>(`${config.endpoints.Admin.DashboardData}/${RouteParams.SelectedDistributorId}/${RouteParams.PeriodType}`),
  };

  // Dashboard
  public Report = {
    getrechargereport: () =>
      this.request<Report.ReportReportResponse>(config.endpoints.Report.RechargeReport),
  };
}

// ✅ Singleton instance
export const mainapiinstance = new mainApiInstanceService();
