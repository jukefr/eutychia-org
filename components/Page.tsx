/** @jsx h */
import { ComponentChildren, h } from "preact";
import { tw } from "@twind";

export default function Page(
  { children, isHome }: { children: ComponentChildren; isHome?: boolean },
) {
  return (
    <div
      class={tw`dark:(bg-darker text-light) min-h-screen`}
    >
      <div
        class={tw`p-4 mx-auto max-w-screen-xl`}
      >
        <nav>
          <ul class={tw`flex`}>
            <li class={tw`mr-2`}>
              <a
                class={isHome
                  ? tw`text-green font-bold`
                  : tw`text-orange-500 hover:text-orange-700`}
                href="/"
              >
                [english]
              </a>
            </li>
            <li>
              <a
                class={isHome
                  ? tw`text-orange-500 hover:text-orange-700`
                  : tw`text-green font-bold`}
                href="/baguette"
              >
                [francais]
              </a>
            </li>
          </ul>
        </nav>
        <hr class={tw`mt-2`} />
        <h1 class={tw`text-5xl mt-5`}>
          <span class={tw`gay`}>eutychia</span>.org
        </h1>
        {children}
      </div>
    </div>
  );
}
