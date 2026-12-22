import { useState } from 'react';

function TextInput() {
    const [text, setText] = useState('');

    return (
        <div>
            <input value={text} onChange={(e) => setText(e.target.value)} />
            <p>你输入了：{text}</p>
        </div>
    );
}

export default TextInput;