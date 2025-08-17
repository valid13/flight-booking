import type { FC } from "react";

type RequestErrorMessageProps = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & { errorMessage?: string };

const ERROR_LABEL = "Error";
const RequestErrorMessage: FC<RequestErrorMessageProps> = ({
  errorMessage,
  ...props
}) => {
  return (
    <div {...props}>
      <p>
        {ERROR_LABEL} : {`${errorMessage}`}
      </p>
    </div>
  );
};

export default RequestErrorMessage;
