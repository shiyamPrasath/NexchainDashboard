//backend/contracts/ShipmentContract.sol
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract ShipmentContract {
    struct Shipment {
        uint256 id;
        string item;
        uint256 quantity;
        string dispatchedTime;
        uint256 timestamp;
        string status;
    }

    uint256 public nextId = 1;
    mapping(uint256 => Shipment) public shipments;

    event ShipmentCreated(
        uint256 indexed id,
        string item,
        uint256 quantity,
        string dispatchedTime,
        uint256 timestamp,
        string status
    );

    event ShipmentStatusUpdated(
        uint256 indexed id,
        string oldStatus,
        string newStatus,
        uint256 timestamp
    );

    /**
     * @notice Create a new shipment
     * @param _item Item description
     * @param _quantity Quantity of the item
     * @param _dispatchedTime Dispatch time as a string
     */
    function createShipment(
        string memory _item,
        uint256 _quantity,
        string memory _dispatchedTime
    ) public {
        uint256 shipmentId = nextId;

        shipments[shipmentId] = Shipment({
            id: shipmentId,
            item: _item,
            quantity: _quantity,
            dispatchedTime: _dispatchedTime,
            timestamp: block.timestamp,
            status: "Dispatched"
        });

        emit ShipmentCreated(
            shipmentId,
            _item,
            _quantity,
            _dispatchedTime,
            block.timestamp,
            "Dispatched"
        );

        nextId++;
    }

    /**
     * @notice Get all shipments
     * @return An array of Shipment structs
     */
    function getShipments() public view returns (Shipment[] memory) {
        Shipment[] memory allShipments = new Shipment[](nextId - 1);
        for (uint256 i = 1; i < nextId; i++) {
            allShipments[i - 1] = shipments[i];
        }
        return allShipments;
    }

    /**
     * @notice Get a specific shipment by ID
     * @param _id Shipment ID
     */
    function getShipment(uint256 _id) public view returns (Shipment memory) {
        require(_id > 0 && _id < nextId, "Invalid shipment ID");
        return shipments[_id];
    }

    /**
     * @notice Update the status of an existing shipment
     * @param _id Shipment ID
     * @param _status New status string
     */
    function updateShipmentStatus(uint256 _id, string memory _status) public {
        require(_id > 0 && _id < nextId, "Shipment does not exist");

        Shipment storage shipment = shipments[_id];
        string memory oldStatus = shipment.status;
        shipment.status = _status;
        shipment.timestamp = block.timestamp;

        emit ShipmentStatusUpdated(_id, oldStatus, _status, block.timestamp);
    }
}


