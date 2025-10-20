import React, { useEffect } from "react";
import { useForm, useFieldArray, FormProvider } from "react-hook-form";
import TaskItem from "./components/TaskItem";

type Task = {
    name: string;
    assignee: string;
    hasDeadline: boolean;
    deadline?: string;
};

type FormValues = {
    projectName: string;
    priority: "low" | "medium" | "high";
    tasks: Task[];
};

export default function App() {
    const methods = useForm<FormValues>({
        defaultValues: {
            projectName: "",
            priority: "medium",
            tasks: [{ name: "", assignee: "", hasDeadline: false, deadline: "" }],
        },
    });

    const {
        control,
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = methods;

    const { fields, append, remove } = useFieldArray({
        control,
        name: "tasks",
    });

    const tasks = watch("tasks");
    const priority = watch("priority");

    // 联动逻辑：如果任务数量 >= 3，则自动设置高优先级
    useEffect(() => {
        if (tasks.length >= 3 && priority !== "high") {
            setValue("priority", "high");
        }
    }, [tasks.length, priority, setValue]);

    const onSubmit = (data: FormValues) => {
        alert(JSON.stringify(data, null, 2));
    };

    return (
        <FormProvider {...methods}>
            <div className="p-8 max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-4">创建项目</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* 项目名称 */}
                    <div>
                        <label className="block font-medium">项目名称</label>
                        <input
                            {...register("projectName", { required: "项目名不能为空" })}
                            className="border p-2 rounded w-full"
                            placeholder="请输入项目名称"
                        />
                        {errors.projectName && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.projectName.message}
                            </p>
                        )}
                    </div>

                    {/* 优先级 */}
                    <div>
                        <label className="block font-medium">优先级</label>
                        <select {...register("priority")} className="border p-2 rounded w-full">
                            <option value="low">低</option>
                            <option value="medium">中</option>
                            <option value="high">高</option>
                        </select>
                        {tasks.length >= 3 && (
                            <p className="text-sm text-blue-600 mt-1">
                                因为任务 ≥ 3，系统自动设置为“高”优先级
                            </p>
                        )}
                    </div>

                    {/* 动态任务列表 */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="block font-medium">任务列表</label>
                            <button
                                type="button"
                                onClick={() =>
                                    append({ name: "", assignee: "", hasDeadline: false, deadline: "" })
                                }
                                className="bg-green-500 text-white px-3 py-1 rounded"
                            >
                                + 添加任务
                            </button>
                        </div>

                        {fields.map((field, index) => (
                            <TaskItem
                                key={field.id}
                                index={index}
                                remove={remove}
                                errors={errors}
                            />
                        ))}
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
                    >
                        提交
                    </button>
                </form>
            </div>
        </FormProvider>
    );
}
