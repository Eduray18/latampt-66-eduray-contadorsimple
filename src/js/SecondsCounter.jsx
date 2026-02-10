import React from "react";
import PropTypes from "prop-types";

const SecondsCounter = (props) => {
    
    const units = Math.floor(props.seconds / 1) % 10;
    const tens = Math.floor(props.seconds / 10) % 10;
    const hundreds = Math.floor(props.seconds / 100) % 10;
    const thousands = Math.floor(props.seconds / 1000) % 10;
    const tenThousands = Math.floor(props.seconds / 10000) % 10;
    const hundredThousands = Math.floor(props.seconds / 100000) % 10;

    return (
        <div className="bigCounter">
            <div className="calendar">
                <i className="far fa-clock"></i>
            </div>
            <div className="six">{hundredThousands}</div>
            <div className="five">{tenThousands}</div>
            <div className="four">{thousands}</div>
            <div className="three">{hundreds}</div>
            <div className="two">{tens}</div>
            <div className="one">{units}</div>
        </div>
    );
};


SecondsCounter.propTypes = {
    seconds: PropTypes.number
};

export default SecondsCounter;