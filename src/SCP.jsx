import React from "react";

function SCP({ selectedSCP }) {
  if (!selectedSCP) {
    return <p>Please select an SCP from the menu.</p>;
  }

  return (
    <div className="scp-container">
      <h1>{selectedSCP.item}</h1>
      <h2>Object Class: {selectedSCP.objectClass}</h2>

      {/* Show image if available */}
      {selectedSCP.image && (
        <img
          src={selectedSCP.image}
          alt={selectedSCP.item}
          width="300"
          style={{ margin: "10px 0" }}
        />
      )}

      {/* Description */}
      {selectedSCP.description && (
        <div>
          <h3>Description</h3>
          {Array.isArray(selectedSCP.description)
            ? selectedSCP.description.map((desc, idx) => <p key={idx}>{desc}</p>)
            : <p>{selectedSCP.description}</p>}
        </div>
      )}

      {/* Special Containment Procedures */}
      {selectedSCP.specialContainmentProcedures && (
        <div>
          <h3>Special Containment Procedures</h3>
          {Array.isArray(selectedSCP.specialContainmentProcedures)
            ? selectedSCP.specialContainmentProcedures.map((proc, idx) => <p key={idx}>{proc}</p>)
            : <p>{selectedSCP.specialContainmentProcedures}</p>}
        </div>
      )}

      {/* Reference */}
      {selectedSCP.reference && (
        <div>
          <h3>Reference</h3>
          <p>{selectedSCP.reference}</p>
        </div>
      )}

      {/* Discovery */}
      {selectedSCP.discovery && (
        <div>
          <h3>Discovery</h3>
          <p>{selectedSCP.discovery}</p>
        </div>
      )}

      {/* Addendums */}
      {selectedSCP.addendums && selectedSCP.addendums.length > 0 && (
        <div>
          <h3>Addendums</h3>
          <ul>
            {selectedSCP.addendums.map((add, idx) => (
              <li key={idx}>{add}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Chronology */}
      {selectedSCP.chronology && selectedSCP.chronology.length > 0 && (
        <div>
          <h3>Chronology</h3>
          <ul>
            {selectedSCP.chronology.map((event, idx) => (
              <li key={idx}>{event}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Appendices */}
      {selectedSCP.appendices && selectedSCP.appendices.length > 0 && (
        <div>
          <h3>Appendices</h3>
          <ul>
            {selectedSCP.appendices.map((app, idx) => (
              <li key={idx}>{app}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Additional Notes */}
      {selectedSCP.additionalNotes && (
        <div>
          <h3>Additional Notes</h3>
          <p>{selectedSCP.additionalNotes}</p>
        </div>
      )}
    </div>
  );
}

export default SCP;
