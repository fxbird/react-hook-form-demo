import React from "react";
import { useFormContext, useWatch } from "react-hook-form";

type TaskItemProps = {
    index: number;
    remove: (index: number) => void;
    errors: any;
};

export default function TaskItem({ index, remove, errors }: TaskItemProps) {
    const {
        register,
    } = useFormContext();

    // 监听当前任务的 hasDeadline 字段
    const hasDeadline = useWatch({
        name: `tasks.${index}.hasDeadline`,
    });

    return (
        <div className="border rounded p-4 mb-4 bg-gray-50 space-y-3">
            <div className="flex justify-between items-center">
                <h3 className="font-semibold">任务 #{index + 1}</h3>
                <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-red-500 text-sm"
                >
                    删除
                </button>
            </div>

            {/* 任务名称 */}
            <input
                {...register(`tasks.${index}.name`, { required: "任务名不能为空" })}
                className="border p-2 rounded w-full"
                placeholder="任务名称"
            />
            {errors.tasks?.[index]?.name && (
                <p className="text-red-500 text-sm">
                    {errors.tasks[index]?.name?.message}
                </p>
            )}

            {/* 负责人 */}
            <input
                {...register(`tasks.${index}.assignee`, { required: "负责人不能为空" })}
                className="border p-2 rounded w-full"
                placeholder="负责人"
            />
            {errors.tasks?.[index]?.assignee && (
                <p className="text-red-500 text-sm">
                    {errors.tasks[index]?.assignee?.message}
                </p>
            )}

            {/* 是否设置截止日期 */}
            <div className="flex items-center gap-2">
                <input
                    type="checkbox"
                    {...register(`tasks.${index}.hasDeadline`)}
                    id={`deadline-${index}`}
                />
                <label htmlFor={`deadline-${index}`}>设置截止日期</label>
            </div>

            {/* 截止日期输入框 */}
            {hasDeadline && (
                <input
                    type="date"
                    {...register(`tasks.${index}.deadline`, {
                        required: "截止日期不能为空",
                    })}
                    className="border p-2 rounded w-full"
                />
            )}
            {errors.tasks?.[index]?.deadline && (
                <p className="text-red-500 text-sm">
                    {errors.tasks[index]?.deadline?.message}
                </p>
            )}
        </div>
    );
}
