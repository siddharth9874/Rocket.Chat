import { SidebarAction } from '@rocket.chat/fuselage';
import { GenericMenu } from '@rocket.chat/ui-client';
import { useLayout } from '@rocket.chat/ui-contexts';
import type { HTMLAttributes } from 'react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useCreateNewMenu } from './hooks/useCreateNewMenu';

type CreateRoomProps = Omit<HTMLAttributes<HTMLElement>, 'is'>;

const NavBarItemCreateNew = (props: CreateRoomProps) => {
	const { t } = useTranslation();
	const { sidebar } = useLayout();
	const [isOpen, setIsOpen] = useState(false);

	const sections = useCreateNewMenu();

	useEffect(() => {
		if (sidebar.shouldToggle && sidebar.isCollapsed) {
			setIsOpen(false);
		}
	}, [sidebar.isCollapsed, sidebar.shouldToggle]);

	return (
		<GenericMenu
			icon='plus'
			sections={sections}
			title={t('Create_new')}
			is={SidebarAction}
			isOpen={isOpen}
			onOpenChange={setIsOpen}
			{...props}
		/>
	);
};

export default NavBarItemCreateNew;
