import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
beforeEach(()=>{window.scrollTo=jest.fn();localStorage.clear();});
test('renders the portfolio and correct social link',()=>{window.history.replaceState({},'','/');render(<App/>);expect(screen.getByRole('heading',{name:/engineering software/i})).toBeInTheDocument();expect(screen.getAllByRole('link',{name:'LinkedIn'})[0]).toHaveAttribute('href','https://www.linkedin.com/in/elon-bytyqi-496364234/');});
test('project search and category filtering',()=>{window.history.replaceState({},'','/project');render(<App/>);fireEvent.change(screen.getByRole('textbox',{name:'Search projects'}),{target:{value:'hospital'}});expect(screen.getByRole('heading',{name:/smart hospital parking/i})).toBeInTheDocument();expect(screen.queryByRole('heading',{name:/SmartFleet AI/i})).not.toBeInTheDocument();});
