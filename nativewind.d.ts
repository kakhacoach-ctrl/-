/// <reference types="nativewind/types" />

declare module 'nativewind/types' {
  import { ComponentProps, ComponentType } from 'react';

  type ClassNameProps<T> = T & { className?: string };

  export type NativeWindComponent<T extends ComponentType<any>> = (
    props: ClassNameProps<ComponentProps<T>>,
  ) => JSX.Element;
}
