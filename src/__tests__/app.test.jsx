// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Root, Home, Prompts, Profile, Achievements } from '../main.jsx';
import { StoreProvider } from '../store.jsx';

let reducedMotion = false;
const data = {profile:{name:'Sam',family:'Our family'},members:[],memories:[],answers:[],goals:[]};
function putData(value=data){ localStorage.setItem('sigmafam-data-v1',JSON.stringify(value)); }
function view(Component){return render(<StoreProvider><Component/></StoreProvider>);}
beforeEach(()=>{localStorage.clear();reducedMotion=false;window.matchMedia=vi.fn(()=>({matches:reducedMotion}));});
afterEach(()=>{cleanup();vi.restoreAllMocks();});

describe('first visit',()=>{
  it('creates a personal space and remembers it after reload',()=>{
    const view=render(<Root/>);
    fireEvent.change(screen.getByLabelText('Your name'),{target:{value:'Sam'}});
    fireEvent.change(screen.getByLabelText(/Your family space/),{target:{value:'Our family'}});
    fireEvent.click(screen.getByRole('button',{name:/Create my space/}));
    expect(screen.getByText('Hi, Sam.')).toBeTruthy();
    view.unmount();render(<Root/>);
    expect(screen.getByText('Hi, Sam.')).toBeTruthy();
  });
  it('migrates the previously saved featured photo',()=>{
    localStorage.setItem('sigmafam-memory','data:image/png;base64,c2FtcGxl');
    render(<Root/>);fireEvent.change(screen.getByLabelText('Your name'),{target:{value:'Sam'}});fireEvent.click(screen.getByRole('button',{name:/Create my space/}));
    expect(JSON.parse(localStorage.getItem('sigmafam-data-v1')).memories[0].photo).toContain('data:image');
  });
});
describe('the family journal',()=>{
  it('saves a memory and restores it',()=>{
    putData();const component=view(Home);
    fireEvent.click(screen.getByRole('button',{name:'Add your first memory'}));
    fireEvent.change(screen.getByLabelText('Title'),{target:{value:'Sunday lunch'}});
    fireEvent.change(screen.getByLabelText(/The story/),{target:{value:'We laughed a lot.'}});
    fireEvent.click(screen.getByRole('button',{name:'Save memory'}));
    expect(screen.getByRole('heading',{name:'Sunday lunch'})).toBeTruthy();
    component.unmount();view(Home);expect(screen.getByText('We laughed a lot.')).toBeTruthy();
  });
  it('reports a storage failure without claiming the memory was saved',()=>{
    putData();view(Home);fireEvent.click(screen.getByRole('button',{name:'Add your first memory'}));fireEvent.change(screen.getByLabelText('Title'),{target:{value:'Unsaved'}});
    vi.spyOn(Storage.prototype,'setItem').mockImplementation(()=>{throw new Error('full');});
    fireEvent.click(screen.getByRole('button',{name:'Save memory'}));
    expect(screen.getByRole('alert').textContent).toContain('could not be saved');
    expect(JSON.parse(localStorage.getItem('sigmafam-data-v1')).memories).toHaveLength(0);
  });
  it('saves a prompt answer and switches category and language',()=>{
    putData();reducedMotion=true;view(Prompts);
    fireEvent.click(screen.getByRole('button',{name:'Nederlands'}));fireEvent.click(screen.getByRole('button',{name:'Herinneringen'}));
    expect(document.querySelector('.prompt-card p').textContent).toBe('Wat is je vroegste herinnering?');
    fireEvent.change(screen.getByLabelText(/Keep an answer/),{target:{value:'A summer at home'}});fireEvent.click(screen.getByRole('button',{name:'Save answer'}));
    expect(screen.getByText('A summer at home')).toBeTruthy();
    fireEvent.click(screen.getByRole('button',{name:'Een andere vraag'}));
    expect(document.querySelector('.prompt-card p').textContent).not.toBe('Wat is je vroegste herinnering?');
  });
  it('slides to a different prompt and unlocks the controls',async()=>{
    putData();view(Prompts);const initial=document.querySelector('.prompt-card p').textContent;const button=screen.getByRole('button',{name:'Find another question'});fireEvent.click(button);expect(button.disabled).toBe(true);
    const track=document.querySelector('.prompt-track');await waitFor(()=>expect(track.className).toContain('-translate-x-full'));await waitFor(()=>expect(button.disabled).toBe(false));expect(track.querySelector('.prompt-card p').textContent).not.toBe(initial);
  });
  it('adds a person and persists them',()=>{
    putData();const component=view(Profile);fireEvent.change(screen.getByLabelText('Name'),{target:{value:'Mum'}});fireEvent.click(screen.getByRole('button',{name:'Add to circle'}));expect(screen.getByText('Mum',{selector:'strong'})).toBeTruthy();component.unmount();view(Profile);expect(screen.getByText('Mum',{selector:'strong'})).toBeTruthy();
  });
  it('tracks a goal and earns a milestone',()=>{
    putData();view(Achievements);fireEvent.change(screen.getByLabelText('What would you like to do?'),{target:{value:'Walk together'}});fireEvent.change(screen.getByLabelText('How many times?'),{target:{value:'1'}});fireEvent.click(screen.getByRole('button',{name:'Add goal'}));fireEvent.click(screen.getByRole('button',{name:'Increase Walk together progress'}));expect(screen.getByText('1 of 1 times · Completed')).toBeTruthy();expect(screen.getByText('A little progress').closest('.milestone').textContent).toContain('Earned');
  });
});
