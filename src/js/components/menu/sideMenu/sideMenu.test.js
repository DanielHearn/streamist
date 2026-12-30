import { mount } from '@vue/test-utils'
import SideMenu from './SideMenu.vue'
import Icons from './../../../icons'

describe('SideMenu', () => {
  const menuItems = [
    {
      itemName: 'Layouts',
      iconName: Icons.layouts
    },
    {
      itemName: 'Favorites',
      iconName: Icons.favorite
    }
  ]
  const slot = '<p>Slot Content</p>'

  const wrapper = mount(SideMenu, {
    props: {
      menuItems: menuItems
    },
    slots: {
      default: slot
    }
  })

  const slotElt = wrapper.find('.menu-content')
  const menuItemElts = wrapper.findAll('.button--menu__text')

  test('Slots', async () => {
    expect(slotElt.html()).toContain(slot)
  })

  test('menuItems', async () => {
    for (let i = 0; i < menuItems.length; i++) {
      expect(menuItemElts[i].text()).toBe(menuItems[i].itemName)
    }
  })

  test('menuItems', async () => {
    for (let i = 0; i < menuItems.length; i++) {
      expect(menuItemElts[i].text()).toBe(menuItems[i].itemName)
    }
  })

  test('loadMenu', async () => {
    expect(wrapper.vm.currentMenu).toBe('')

    for (let i = 0; i < menuItems.length; i++) {
      await menuItemElts[i].trigger('click')
      expect(wrapper.vm.currentMenu).toBe(menuItems[i].itemName)
    }
  })

  test('closeMenu', async () => {
    wrapper.vm.closeMenu()
    expect(wrapper.vm.currentMenu).toBe('')

    // Test toggling menu by repeated clicks
    await menuItemElts[0].trigger('click')
    expect(wrapper.vm.currentMenu).toBe(menuItems[0].itemName)
    await menuItemElts[0].trigger('click')
    expect(wrapper.vm.currentMenu).toBe('')
  })
})
