import { useState } from 'react'
import { X, User} from "lucide-react"

export function SettingsModal({isOpen, onClose, settings, onUpdateSettings}) {
    const [draftUsername, setDraftUsername] = useState(() =>  
        settings?.username ? settings.username : ""
    )

    if (!isOpen) return null

    return (
        <div>
            <dialog className="modal" open>
                <div className="modal-box">
                    <button 
                        type="button"
                        className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                        onClick={onClose}
                    > 
                        <X />
                    </button>
                    <h3 className="font-bold text-lg mb-6">Settings</h3>
                    

                        
                    <fieldset className="fieldset w-full">
                        <label className="label text-sm">Name</label>
                        
                        <div className="flex items-center gap-2 w-full">
                            <label className="input flex-1 min-w-0">
                                <User />
                                <input 
                                placeholder="Hello!"
                                value={draftUsername}
                                onChange={(e) => setDraftUsername(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        onUpdateSettings("username", draftUsername)
                                    }
                                }}>
                                </input>
                            </label>
                            
                            <button 
                            type="button" 
                            className="btn"
                            onClick={() => onUpdateSettings("username", draftUsername)}>
                                Save
                            </button>
                            </div>
                            
                    </fieldset>

                </div>
                <div className="modal-backdrop" onClick={onClose} />
            </dialog>
        </div>
        
    )
}