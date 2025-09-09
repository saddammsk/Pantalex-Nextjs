import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'

function LanguageSelector() {
    return (
            <Menu>
                <MenuButton className="text-sm cursor-pointer transition-all duration-300 hover:opacity-80 font-semibold text-black-1000 flex items-center gap-1.5">
                    <img src="/images/globe-icon.svg" alt="" />
                    German
                    <img src="/images/dropdarrow.svg" alt="" />
                </MenuButton>

                <MenuItems
                    transition
                    anchor="bottom end"
                    className="w-32 z-50 origin-top-right rounded-xl border border-black/10 shadow-lg bg-white p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0"
                >
                    <MenuItem>
                        <button className="group cursor-pointer hover:bg-black/20 flex w-full items-center text-black gap-2 rounded-lg px-3 py-1 data-focus:bg-black/10">

                            English
                        </button>
                    </MenuItem>
                    <MenuItem>
                        <button className="group cursor-pointer flex w-full items-center text-black gap-2 rounded-lg px-3 py-1 data-focus:bg-black/10">
                            Arabic
                        </button>
                    </MenuItem>
                    <MenuItem>
                        <button className="group cursor-pointer flex w-full items-center text-black gap-2 rounded-lg px-3 py-1 data-focus:bg-black/10">
                            German
                        </button>
                    </MenuItem>
                </MenuItems>
            </Menu>
    )
}

export default LanguageSelector