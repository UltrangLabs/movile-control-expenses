import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";

import { router } from "src/core/common/presentation/routes/router";
import { createQueryClient } from "src/core/config/presentation/query-client.config";

import { BudgetProvider } from "src/features/transactions/presentation/provider/budget.provider";

import "src/index.css";

const queryClient = createQueryClient();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <BudgetProvider>
                <RouterProvider router={router} />
            </BudgetProvider>
        </QueryClientProvider>
    </StrictMode>,
);
