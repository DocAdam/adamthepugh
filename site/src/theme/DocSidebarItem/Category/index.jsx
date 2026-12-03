import React, {useEffect} from 'react';
import clsx from 'clsx';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {Collapsible, ThemeClassNames, useCollapsible, usePrevious, useThemeConfig} from '@docusaurus/theme-common';
import {isActiveSidebarItem, useDocSidebarItemsExpandedState, useVisibleSidebarItems} from '@docusaurus/plugin-content-docs/client';
import OriginalCategory from '@theme-original/DocSidebarItem/Category';
import DocSidebarItems from '@theme/DocSidebarItems';

function CategoryButton({item, activePath, onItemClick, level, index, tabIndex}) {
  const active = isActiveSidebarItem(item, activePath);
  const previousPath = usePrevious(activePath);
  const {collapsed, setCollapsed} = useCollapsible({initialState: () => !active && item.collapsed});
  const {expandedItem, setExpandedItem} = useDocSidebarItemsExpandedState();
  const {docs: {sidebar: {autoCollapseCategories}}} = useThemeConfig();

  useEffect(() => {
    if (active && previousPath !== activePath) {
      setCollapsed(false);
    } else if (autoCollapseCategories && expandedItem != null && expandedItem !== index) {
      setCollapsed(true);
    }
  }, [active, activePath, previousPath, autoCollapseCategories, expandedItem, index, setCollapsed]);

  return (
    <li className={clsx(
      ThemeClassNames.docs.docSidebarItemCategory,
      ThemeClassNames.docs.docSidebarItemCategoryLevel(level),
      'menu__list-item',
      item.className,
      {'menu__list-item--collapsed': collapsed},
    )}>
      <div className="menu__list-item-collapsible">
        <button
          type="button"
          className={clsx('clean-btn menu__link menu__link--sublist menu__link--sublist-caret', {
            'menu__link--active': active,
          })}
          aria-expanded={!collapsed}
          tabIndex={tabIndex}
          onClick={() => {
            onItemClick?.(item);
            setExpandedItem(collapsed ? index : null);
            setCollapsed(!collapsed);
          }}>
          {item.label}
        </button>
      </div>
      <Collapsible as="ul" className="menu__list" lazy collapsed={collapsed}>
        <DocSidebarItems
          items={item.items}
          activePath={activePath}
          level={level + 1}
          tabIndex={collapsed ? -1 : 0}
          onItemClick={onItemClick}
        />
      </Collapsible>
    </li>
  );
}

export default function DocSidebarItemCategory(props) {
  const isBrowser = useIsBrowser();
  const children = useVisibleSidebarItems(props.item.items, props.activePath);
  // Keep the theme's server-rendered fallback link and its linked-category behavior.
  if (!isBrowser || props.item.href || !props.item.collapsible || !children.length) {
    return <OriginalCategory {...props} />;
  }
  return <CategoryButton {...props} />;
}
