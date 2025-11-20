import * as RadixLabel from "@radix-ui/react-label";

export default function Label({ children, ...rest }) {
  return (
    <RadixLabel.Root
      {...rest}
      className="text-sm font-medium text-gray-700 mb-1 block"
    >
      {children}
    </RadixLabel.Root>
  );
}
