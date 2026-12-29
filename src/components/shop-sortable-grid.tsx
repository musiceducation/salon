"use client";

import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  type DragEndEvent,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  sortableKeyboardCoordinates,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode } from "react";

type Props<T extends { id: string }> = {
  items: T[];
  enabled: boolean;
  className: string;
  onReorder: (next: T[]) => void;
  renderItem: (item: T, dragHandle: ReactNode) => ReactNode;
  dragLabel: string;
};

function SortableCard({
  id,
  enabled,
  dragLabel,
  children,
}: {
  id: string;
  enabled: boolean;
  dragLabel: string;
  children: (handle: ReactNode) => ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: !enabled,
  });

  const handle = enabled ? (
    <button
      type="button"
      className="absolute right-2 top-2 z-10 rounded-md border border-neutral-200 bg-white/90 px-1.5 py-1 text-[10px] font-medium tracking-wide text-neutral-500 shadow-sm"
      aria-label={dragLabel}
      {...attributes}
      {...listeners}
    >
      ⋮⋮
    </button>
  ) : null;

  return (
    <li
      ref={setNodeRef}
      className={`relative h-full ${isDragging ? "z-20 opacity-80" : ""}`}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      {children(handle)}
    </li>
  );
}

export function ShopSortableGrid<T extends { id: string }>({
  items,
  enabled,
  className,
  onReorder,
  renderItem,
  dragLabel,
}: Props<T>) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) {
      return;
    }
    const oldIndex = items.findIndex((item) => item.id === active.id);
    const newIndex = items.findIndex((item) => item.id === over.id);
    if (oldIndex < 0 || newIndex < 0) {
      return;
    }
    onReorder(arrayMove(items, oldIndex, newIndex));
  }

  return (
    <DndContext
      id="salon-shop-sort"
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <SortableContext items={items.map((item) => item.id)} strategy={rectSortingStrategy}>
        <ul className={className}>
          {items.map((item) => (
            <SortableCard key={item.id} id={item.id} enabled={enabled} dragLabel={dragLabel}>
              {(handle) => renderItem(item, handle)}
            </SortableCard>
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
