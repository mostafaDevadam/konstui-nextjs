


// global.d.ts
declare module 'konsta/config' {
  type TailwindConfig = import('tailwindcss').Config | Record<string, any>;
  
  function konstaConfig(config: TailwindConfig): TailwindConfig;
  
  export default konstaConfig;
}
