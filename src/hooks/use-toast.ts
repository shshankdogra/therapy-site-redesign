import * as React from "react";
import type { ToastActionElement, ToastProps } from "@/components/ui/toast";

const MAX_TOASTS = 1;
const AUTO_REMOVE_DELAY = 900000;

type AppToast = ToastProps & {
  id: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: ToastActionElement;
};

type ToastState = {
  items: AppToast[];
};

type ToastAction =
  | { type: "ADD"; toast: AppToast }
  | { type: "UPDATE"; id: string; updates: Partial<AppToast> }
  | { type: "CLOSE"; id?: string }
  | { type: "REMOVE"; id?: string };

let idCounter = 0;
const nextId = () => `${++idCounter}`;

const removalTimers = new Map<string, ReturnType<typeof setTimeout>>();

const scheduleRemoval = (id: string, dispatch: (a: ToastAction) => void) => {
  if (removalTimers.has(id)) return;

  const timer = setTimeout(() => {
    removalTimers.delete(id);
    dispatch({ type: "REMOVE", id });
  }, AUTO_REMOVE_DELAY);

  removalTimers.set(id, timer);
};

const toastReducer = (state: ToastState, action: ToastAction): ToastState => {
  switch (action.type) {
    case "ADD":
      return {
        items: [action.toast, ...state.items].slice(0, MAX_TOASTS),
      };

    case "UPDATE":
      return {
        items: state.items.map((t) =>
          t.id === action.id ? { ...t, ...action.updates } : t,
        ),
      };

    case "CLOSE":
      return {
        items: state.items.map((t) =>
          action.id === undefined || t.id === action.id
            ? { ...t, open: false }
            : t,
        ),
      };

    case "REMOVE":
      return {
        items:
          action.id === undefined
            ? []
            : state.items.filter((t) => t.id !== action.id),
      };

    default:
      return state;
  }
};

let globalState: ToastState = { items: [] };
const subscribers = new Set<(state: ToastState) => void>();

const dispatch = (action: ToastAction) => {
  globalState = toastReducer(globalState, action);
  subscribers.forEach((fn) => fn(globalState));
};

type CreateToast = Omit<AppToast, "id">;

const createToast = (props: CreateToast) => {
  const id = nextId();

  dispatch({
    type: "ADD",
    toast: {
      ...props,
      id,
      open: true,
      onOpenChange: (open) => {
        if (!open) {
          dispatch({ type: "CLOSE", id });
          scheduleRemoval(id, dispatch);
        }
      },
    },
  });

  return {
    id,
    update: (updates: Partial<AppToast>) =>
      dispatch({ type: "UPDATE", id, updates }),
    dismiss: () => {
      dispatch({ type: "CLOSE", id });
      scheduleRemoval(id, dispatch);
    },
  };
};

const useToast = () => {
  const [state, setState] = React.useState(globalState);

  React.useEffect(() => {
    subscribers.add(setState);
    return () => {
      subscribers.delete(setState);
    };
  }, []);

  return {
    toasts: state.items,
    toast: createToast,
    dismiss: (id?: string) => {
      dispatch({ type: "CLOSE", id });
      if (id) scheduleRemoval(id, dispatch);
    },
  };
};

export { useToast, createToast as toast };
