from sqlalchemy.orm import Session
from app.models import LedgerEntry
from app.utils.merkle import MerkleTree
from app.utils.crypto import sign_data
import hashlib
from datetime import datetime

def get_last_hash(db: Session) -> str:
    last_entry = db.query(LedgerEntry).order_by(LedgerEntry.id.desc()).first()
    return last_entry.data_hash if last_entry else "0" * 64  # Genesis hash

def create_ledger_entry(db: Session, event_type: str, data: dict, previous_hash: str = None):
    if not previous_hash:
        previous_hash = get_last_hash(db)
    data_str = str(data)
    data_hash = hashlib.sha256(data_str.encode()).hexdigest()
    merkle_root = MerkleTree([data_hash]).get_root()  # Simplified for single entry
    signature = sign_data(data_hash)
    entry = LedgerEntry(
        event_type=event_type,
        data_hash=data_hash,
        previous_hash=previous_hash,
        merkle_root=merkle_root,
        timestamp=datetime.utcnow(),
        signature=signature
    )
    db.add(entry)
    db.commit()
    return entry

def verify_chain(db: Session) -> bool:
    entries = db.query(LedgerEntry).order_by(LedgerEntry.id).all()
    for i, entry in enumerate(entries):
        if i > 0 and entry.previous_hash != entries[i-1].data_hash:
            return False
        # Verify signature (mocked)
        if not verify_signature(entry.data_hash, entry.signature):
            return False
    return True