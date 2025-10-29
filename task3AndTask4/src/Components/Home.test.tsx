/// <reference types="@testing-library/jest-dom" />
import React from "react";
import Home from "./Home";
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slice/CartSlice";

describe("Home Component", () => {
    beforeEach(() => {
      const store = configureStore({ reducer: { cart: cartReducer } });
      render(
        <Provider store={store}>
          <Home />
        </Provider>
      );
  });

  it("should render without crashing", () => {
    expect(screen.getByText("Shopping App")).toBeInTheDocument();
  });

 
  it("increases total items and amount when Add to Cart is clicked on Product 1", async() => {

    expect(screen.getByText("Total Items:")).toHaveTextContent("Total Items: 0");
    expect(screen.getByText("Total Cost:")).toHaveTextContent("Total Cost: $0.00");

    const addButton = screen.getAllByText("Add to Cart")[0];
    addButton.click();

    expect( await screen.getByText(/Total Items:/)).toHaveTextContent("Total Items: 1");
    expect( await screen.getByText(/Total Cost:/)).toHaveTextContent("Total Cost: $10.00");
      });

});