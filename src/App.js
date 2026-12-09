import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './header/header';
import Body from './body/body';
import Footer from './footer/footer';
import DetailPage from './detail/DetailPage';
import './App.css';

export default function App() {
  return <div className="app"><Header /><Routes><Route path="/" element={<Body />} /><Route path="/projects/:id" element={<DetailPage type="project" />} /><Route path="/certificates/:id" element={<DetailPage type="certificate" />} /><Route path="*" element={<Body />} /></Routes><Footer /></div>;
}
