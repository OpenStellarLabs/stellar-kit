import { Address, contract, nat } from "soroban-sdk";

export const HelloContract = contract((options) => ({
  ...options,
  initialize: (admin: Address) => {
    options.storage.set(admin, true);
  },
  
  hello: (name: string): string => {
    return `Hello, ${name}!`;
  },
  
  setGreeting: (admin: Address, greeting: string) => {
    const isAdmin = options.storage.get(admin) ?? false;
    if (!isAdmin) {
      throw new Error("Not authorized");
    }
    options.storage.set("greeting", greeting);
  },
  
  getGreeting: (): string => {
    return options.storage.get("greeting") ?? "Hello";
  }
}));
