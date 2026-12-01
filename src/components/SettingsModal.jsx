import { useState } from 'react'
import { X, User, Check, Pencil, ClipboardList, Star, Sparkles, Heart, Bell, Pin, Crown} from "lucide-react"

export const ICONS = {
  list: ClipboardList,
  star: Star,
  sparkles: Sparkles,
  heart: Heart,
  bell: Bell,
  pin: Pin,
  crown: Crown,
}

export function SettingsModal({isOpen, onClose, settings, onUpdateSettings}) {
    const [draftUsername, setDraftUsername] = useState(() =>  
        settings?.username ? settings.username : ""
    )
    const [draftListname, setDraftListname] = useState(() =>  
        settings?.listname ? settings.listname : "Todos"
    )
    const [draftingUsername, setDraftingUsername] = useState(false)
    const [draftingListname, setDraftingListname] = useState(false)
    const SelectedIcon = ICONS[settings.icon] ?? ICONS.list

    if (!isOpen) return null

    return (
        <div>
            <dialog className="modal" open>
                <div className="modal-box h-6/12">
                    <button 
                        type="button"
                        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        onClick={onClose}
                    > 
                        <X />
                    </button>
                    <h3 className="font-bold text-lg mb-6">Settings</h3>
                    

                        
                    <fieldset className="fieldset w-full">
                        <label className="label text-sm">Your Name</label>
                        
                        <div className="flex items-center gap-2 w-full mb-4">
                            <label className={`input flex-1 min-w-0 ${!draftingUsername ? "input-ghost bg-transparent border-none" : ""} `}>
                                <User />
                                <input 
                                    className={!draftingUsername ? "disabled:text-base-content cursor-default" : ""}
                                    disabled={!draftingUsername}
                                    value={draftUsername}
                                    onChange={(e) => setDraftUsername(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            onUpdateSettings("username", draftUsername)
                                            setDraftingUsername(false)
                                        }
                                    }}>
                                </input>
                            </label>
                            
                            <button 
                                type="button" 
                                className="btn btn-ghost btn-sm btn-square"
                                onClick={
                                    draftingUsername 
                                    ? () => {
                                        onUpdateSettings("username", draftUsername)
                                        setDraftingUsername(false)
                                        } 
                                    : () => {setDraftingUsername(true)}
                                }
                            >
                                { draftingUsername ? <Check className="h-4 w-4"/> : <Pencil className="h-4 w-4"/>}
                            </button>
                        </div>

                        <label className="label text-sm">List Name</label>
                        
                        <div className="flex items-center gap-2 w-full">
                            <label className={`input flex-1 min-w-0 ${!draftingListname ? "input-ghost bg-transparent border-none" : ""} `}>
                                <ClipboardList />
                                <input 
                                    className={!draftingListname ? "disabled:text-base-content cursor-default" : ""}
                                    disabled={!draftingListname}
                                    value={draftListname}
                                    onChange={(e) => setDraftListname(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            onUpdateSettings("listname", draftListname)
                                            setDraftingListname(false)
                                        }
                                    }}>
                                </input>
                            </label>
                            
                            <button 
                                type="button" 
                                className="btn btn-ghost btn-sm btn-square"
                                onClick={
                                    draftingListname 
                                    ? () => {
                                        onUpdateSettings("listname", draftListname)
                                        setDraftingListname(false)
                                        } 
                                    : () => {setDraftingListname(true)}
                                }
                            >
                                { draftingListname ? <Check className="h-4 w-4"/> : <Pencil className="h-4 w-4"/>}
                            </button>
                        </div>

                        <label className="label text-sm">Icon</label>
                        
                        <div className="flex items-center gap-2 w-full">
                            <div className="dropdown dropdown-start">
                                <div tabIndex={0} role="button" className="btn m-1">
                                    < SelectedIcon />
                                    <span>{settings.icon}</span>
                                </div>
                                <ul tabIndex={-1} className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                    <div className="overflow-y-auto max-h-36">
                                        {Object.entries(ICONS).map(([key, IconComponent]) => ( 
                                            <li key={key}>
                                                <button
                                                    type="button" 
                                                    className={settings.icon === key ? "menu-active" : ""}
                                                    onClick={() => {
                                                        onUpdateSettings("icon", key)
                                                        document.activeElement?.blur()
                                                    }}
                                                >  
                                                    < IconComponent />
                                                    <span>{key}</span>
                                                </button>
                                            </li> 
                                        ))}
                                    </div>
                                </ul>
                            </div>
                        </div>

                            
                            
                    </fieldset>

                </div>
                <div className="modal-backdrop" onClick={onClose} />
            </dialog>
        </div>
        
    )
}