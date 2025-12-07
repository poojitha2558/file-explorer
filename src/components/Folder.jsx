import React from 'react';

const Folder = ({explorer}) => {
    const [expand, setExpand] = React.useState(true);

    if(explorer.isFolder){ 
        return (
            <div>
                <div onClick={() => setExpand(!expand)} style={{cursor: 'pointer'}}>
                    {expand ? '📂' : '📁'} {explorer.name}
                </div>
                <div style={{paddingLeft: "20px", display: expand ? "block" : "none"}}>
                    {
                        explorer.items.map((item) => (
                            <Folder key={item.id} explorer={item} />
                        ))
                    }
                </div>
            </div>
        );
    } else {
        return (
            <div>
                📄 {explorer.name}
            </div>
        );
    }
}

export default Folder;
