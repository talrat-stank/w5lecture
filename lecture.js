

//-------------------------------- Keeping things in order
//const pitches = [60, 62, 64, 65, 67];
//
// console.log(pitches)
// console.log(pitches[0])
// console.log(pitches[1])
// console.log(pitches[2])
//


//-------------------------------- Naming Things
// const pitchesObj = {
//     first: 60,
//     second: 62,
//     third: 64,
//     fourth: 65,
//     fifth: 67
// };
//
// console.log(pitchesObj)
// console.log(pitchesObj.first)
// console.log(pitchesObj.second)
//
//


//-------------------------------- Arrays vs. Objects
// pitches[1] = 63;
// console.log(pitches)


// const note = {pitch: 60, duration: 1};
//
// note.pitch = 61;
// console.log(note.pitch);

//-------------------------------- Using Arrays for Sound
const ctx = new AudioContext();
const master = new GainNode(ctx, {gain:0.1});
master.connect(ctx.destination);

const myNotes = [60, 62, 64, 65, 67]; // MIDI notes

const melody = {
    note1: {
        pitch: 60,
        duration: 0.5
    },
    note2: {
        pitch: 70,
        duration: 1
    },
    note3: {
        pitch: 69,
        duration: 0.75
    },
    note5: {
        pitch: 65,
        duration: 0.25
    },
    note6: {
        pitch: 62,
        duration: 2
    }
}
     // MIDI notes

const mtof = function(m) {
    return 440 * 2**((m-69)/12);
};

const playNote = function(midi, t) {
    const osc = new OscillatorNode(ctx, {frequency:mtof(midi)});
    const env = new GainNode(ctx, {gain: 0.})
    osc.connect(env).connect(master);
    osc.start(t);
    env.gain.cancelScheduledValues(t)
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(1., t + 0.1)
    env.gain.linearRampToValueAtTime(0., t + 0.5)
    osc.stop(t+0.5);
};


document.querySelector("button").onclick = ()=>{
    //--------------------------------What is Iteration?
    // playNote(60, ctx.currentTime);
    // playNote(62, ctx.currentTime+0.5);
    // playNote(64, ctx.currentTime+1);

    //------------------------------- Iteration (while loop)
    // let i = 0;
    // while (i < 4) {
    //     console.log("Step:", i);
    //     i = i + 1; // add 1 each time
    // }

    //-------------------------------- Shortcut for Adding 1
    // let i = 0;
    // while (i < 4) {
    //     console.log("Step:", i);
    //     i++; // shortcut version
    // }
    ///-------------------------------- For Loop (shorthand)
    // for (let i = 0; i < 4; i++) {
    //     console.log("Step:", i);
    // }

    //---------------------------------- Iterating Through the Array
    // let now = ctx.currentTime;
    //
    // for (let i = 0; i < myNotes.length; i++) {
    //     playNote(myNotes[i], now + i*0.6);
    // }

    //-------------------------------iterating over object keys
    // let start = ctx.currentTime;
    //
    // for (const key in melody) {
    //     let n = melody[key];
    //     playNote(n.pitch, start);
    //     start += n.duration;
    // }


    // let index = 0;
    //
    // const stepMelody = function() {
    //     let n = myNotes[index];
    //     playNote(n, ctx.currentTime);
    //     index = (index + 1) % myNotes.length; // loop around
    // };
    // setInterval(stepMelody, 600); // every 600 ms




    //forEach Example

    // myNotes.forEach(function(p, i) {
    //     playNote(p, ctx.currentTime + i*0.4);
    // });
}