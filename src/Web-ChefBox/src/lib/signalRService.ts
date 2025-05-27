import * as signalR from "@microsoft/signalr";
import { Notification } from "@/types/notification";
import api from "./api";

type NotificationCallback = (notification: Notification) => void;

class SignalRService {
  private connection: signalR.HubConnection | null = null;
  private listeners: NotificationCallback[] = [];
  private userId: string | null = null;

  public init(userId: string): Promise<void> {
    this.userId = userId;

    const baseURL =
      "https://chefbox-api-dotnet-hgekdketbqdrevbg.eastus-01.azurewebsites.net";

    this.connection = new signalR.HubConnectionBuilder()
      .withUrl(`${baseURL}/notificationHub`, {
        withCredentials: false,
        accessTokenFactory: () => {
          const authHeader = api.defaults.headers.common[
            "Authorization"
          ] as string;
          if (authHeader && authHeader.startsWith("Bearer ")) {
            // Removendo o 'Bearer' pois o SignalR recebe apenas o token
            return authHeader.substring(7);
          }
          return "";
        },
      })
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Error)
      .build();

    this.connection.on("ReceiveNotification", (notification: Notification) => {
      this.listeners.forEach((callback) => callback(notification));
    });

    return this.connection
      .start()
      .then(() => {
        if (this.connection) {
          return this.connection.invoke("JoinUserChannel", userId);
        }
      })
      .catch((error) => {
        console.error("Erro ao conectar com o SignalR Hub:", error);
        throw error;
      });
  }

  public onNotification(callback: NotificationCallback): void {
    this.listeners.push(callback);
  }

  public removeListener(callback: NotificationCallback): void {
    this.listeners = this.listeners.filter((listener) => listener !== callback);
  }

  public disconnect(): Promise<void> {
    if (this.connection) {
      if (
        this.connection.state === signalR.HubConnectionState.Connected &&
        this.userId
      ) {
        return this.connection
          .invoke("LeaveUserChannel", this.userId)
          .then(() => {
            return this.connection!.stop();
          })
          .catch((error) => {
            console.error("Erro ao sair do canal de usuário:", error);
            return this.connection!.stop();
          });
      } else {
        return this.connection!.stop().catch((error) => {
          console.error("Erro ao parar conexão SignalR:", error);
          return Promise.resolve();
        });
      }
    }

    return Promise.resolve();
  }
}

export const signalRService = new SignalRService();
