
export enum Sender {
  USER = 'user',
  AI = 'ai',
}

export interface Source {
  title: string;
  uri: string;
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  sources?: Source[];
}
