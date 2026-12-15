import raw from "!!raw-loader!./foo"; // expect: import/no-webpack-loader-syntax

export const used = [raw];
