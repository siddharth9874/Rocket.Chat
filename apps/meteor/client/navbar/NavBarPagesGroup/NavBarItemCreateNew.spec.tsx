import type { LayoutContextValue } from '@rocket.chat/ui-contexts';
import { useLayout } from '@rocket.chat/ui-contexts';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import NavBarItemCreateNew from './NavBarItemCreateNew';

jest.mock('@rocket.chat/ui-contexts', () => ({
	...jest.requireActual('@rocket.chat/ui-contexts'),
	useLayout: jest.fn(),
}));

jest.mock('@rocket.chat/ui-client', () => ({
	GenericMenu: ({ isOpen, onOpenChange }: { isOpen?: boolean; onOpenChange?: (isOpen: boolean) => void }) => (
		<>
			<button type='button' onClick={() => onOpenChange?.(!isOpen)}>
				Create New
			</button>
			{isOpen && <div role='menu'>Create menu</div>}
		</>
	),
}));

jest.mock('react-i18next', () => ({
	useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock('./hooks/useCreateNewMenu', () => ({
	useCreateNewMenu: () => [],
}));

const mockedUseLayout = useLayout as jest.MockedFunction<typeof useLayout>;

const createLayout = (shouldToggle: boolean, isCollapsed: boolean): LayoutContextValue => ({
	isEmbedded: false,
	showTopNavbarEmbeddedLayout: false,
	isTablet: shouldToggle,
	isMobile: shouldToggle,
	roomToolboxExpanded: true,
	sidebar: {
		overlayed: false,
		setOverlayed: jest.fn(),
		isCollapsed,
		shouldToggle,
		toggle: jest.fn(),
		collapse: jest.fn(),
		expand: jest.fn(),
		close: jest.fn(),
	},
	sidePanel: {
		displaySidePanel: true,
		closeSidePanel: jest.fn(),
		openSidePanel: jest.fn(),
	},
	navbar: {
		searchExpanded: false,
		expandSearch: jest.fn(),
		collapseSearch: jest.fn(),
	},
	size: {
		sidebar: '240px',
		contextualBar: '380px',
	},
	contextualBarExpanded: false,
	contextualBarPosition: 'relative',
	hiddenActions: {
		roomToolbox: [],
		messageToolbox: [],
		composerToolbox: [],
		userToolbox: [],
	},
});

describe('NavBarItemCreateNew', () => {
	it('closes the menu when the mobile sidebar collapses', async () => {
		const user = userEvent.setup();
		mockedUseLayout.mockReturnValue(createLayout(true, false));

		const { rerender } = render(<NavBarItemCreateNew />);

		await user.click(screen.getByRole('button', { name: 'Create New' }));
		expect(screen.getByRole('menu')).toBeInTheDocument();

		mockedUseLayout.mockReturnValue(createLayout(true, true));
		rerender(<NavBarItemCreateNew />);

		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
	});

	it('keeps the menu behavior unchanged on desktop', async () => {
		const user = userEvent.setup();
		mockedUseLayout.mockReturnValue(createLayout(false, false));

		const { rerender } = render(<NavBarItemCreateNew />);

		await user.click(screen.getByRole('button', { name: 'Create New' }));
		expect(screen.getByRole('menu')).toBeInTheDocument();

		rerender(<NavBarItemCreateNew />);

		expect(screen.getByRole('menu')).toBeInTheDocument();
	});
});
