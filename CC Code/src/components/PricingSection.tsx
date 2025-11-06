import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { pricingTable } from "../data/courses";

interface PricingSectionProps {
  onCTAClick: () => void;
}

export function PricingSection({ onCTAClick }: PricingSectionProps) {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-black to-[#0a0a0a]">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-5xl mb-12 text-center" style={{ fontWeight: 900 }}>
          Unsere <span className="text-[#D4AF37]">Mitgliedschaften</span>
        </h2>
        
        <div className="bg-[#0a0a0a] border border-[#D4AF37]/20 rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-[#D4AF37]/20 hover:bg-transparent">
                <TableHead className="text-[#D4AF37]" style={{ fontWeight: 700 }}>Mitgliedschaft</TableHead>
                <TableHead className="text-[#D4AF37]" style={{ fontWeight: 700 }}>Preis / Monat</TableHead>
                <TableHead className="text-[#D4AF37]" style={{ fontWeight: 700 }}>Vorteile</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricingTable.map((item, index) => (
                <TableRow key={index} className="border-b border-[#D4AF37]/10 hover:bg-[#D4AF37]/5">
                  <TableCell style={{ fontWeight: 700 }}>{item.membership}</TableCell>
                  <TableCell className="text-[#D4AF37]" style={{ fontWeight: 700 }}>{item.price}</TableCell>
                  <TableCell className="text-gray-400">{item.benefits}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        <div className="text-center mt-10">
          <Button 
            onClick={onCTAClick}
            size="lg"
            className="bg-[#D4AF37] text-black hover:bg-[#C19F2F]"
          >
            Jetzt Mitglied werden <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
