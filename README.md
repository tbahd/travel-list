
# Packing List App

A simple React application that helps users create and manage a packing list. Users can add items, mark them as packed, delete individual items, or clear the entire list. The app also shows packing statistics.

## Demo
https://trip-list-app.netlify.app

## Features

* Add new items to the packing list
* Mark items as packed or unpacked
* Delete individual items
* Clear the entire packing list with confirmation
* View packing stats (packed vs unpacked items)

## Built With

* React
* React Hooks (`useState`)
* JavaScript
* CSS

## Project Structure

```
src/
├── components/
│   ├── Form.jsx
│   ├── Logo.jsx
│   ├── PackingList.jsx
│   └── Stats.jsx
├── App.jsx
└── index.js
```

## How It Works

* The app stores all packing items in state using `useState`
* Items are added via the `Form` component
* Each item can be toggled between packed and unpacked
* Items can be removed individually or all at once
* The `Stats` component displays packing progress


## Learning Goals

* Practicing state management with React
* Passing data and functions via props
* Handling user events
* Conditional rendering and list updates


