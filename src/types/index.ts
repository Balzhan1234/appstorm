export type User = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

export type Account = User & {
  passwordHash: string;
};

export type Article = {
  id: string;
  title: string;
  category: string;
  icon: string;
  description: string;
};

export type Message = {
  id: string;
  text: string;
  mine: boolean;
};
