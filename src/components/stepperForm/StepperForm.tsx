"use client";

import React, { useEffect, useState } from "react";
import { Button, message, Steps, theme } from "antd";
import { FormProvider, useForm } from "react-hook-form";
import { getFromLocalStorage, setLocalStorage } from "@/utils/local-storage";

interface ISteps {
  title?: string;
  content?: React.ReactElement | React.ReactNode;
}
interface IStepsProps {
  steps: ISteps[];
  persistKey: string;
  submitHandler: (el: any) => void;
}

const StepperForm = ({ steps, submitHandler, persistKey }: IStepsProps) => {
  const { token } = theme.useToken();
  const [current, setCurrent] = useState<number>(
    !!getFromLocalStorage
      ? Number(JSON.parse(getFromLocalStorage("step") as string)?.step)
      : 0
  );

  const [savedValues, setSavedValues] = useState(
    !!getFromLocalStorage(persistKey)
      ? JSON.parse(getFromLocalStorage(persistKey) as string)
      : ""
  );

  useEffect(() => {
    setLocalStorage("step", JSON.stringify({ step: current }));
  }, [current]);

  const next = () => {
    setCurrent(current + 1);
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const items = steps.map((item) => ({ key: item.title, title: item.title }));

  const methods = useForm({ defaultValues: savedValues });
  const watch = methods.watch();
  const { handleSubmit, reset } = methods;

  useEffect(() => {
    setLocalStorage(persistKey, JSON.stringify(watch));
  }, [watch, persistKey, methods]);

  const handleOnSubmit = (data: any) => {
    submitHandler(data);
    reset();
    setLocalStorage("step", JSON.stringify({ step: 0 }));
    setLocalStorage(persistKey, JSON.stringify({}));
  };

  const contentStyle: React.CSSProperties = {
    color: token.colorTextTertiary,
    backgroundColor: token.colorFillAlter,
    borderRadius: token.borderRadiusLG,
    border: `1px dashed ${token.colorBorder}`,
    marginTop: 16,
  };

  return (
    <>
      <Steps current={current} items={items} />
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <div style={contentStyle}>{steps[current]?.content}</div>
          <div style={{ marginTop: 24 }}>
            {current > 0 && (
              <Button style={{ margin: "0 8px" }} onClick={() => prev()}>
                Previous
              </Button>
            )}
            {current < steps.length - 1 && (
              <Button type="primary" onClick={() => next()}>
                Next
              </Button>
            )}

            {current === steps.length - 1 && (
              <Button
                htmlType="submit"
                type="primary"
                onClick={() => message.success("Processing complete!")}
              >
                Done
              </Button>
            )}
          </div>
        </form>
      </FormProvider>
    </>
  );
};

export default StepperForm;
